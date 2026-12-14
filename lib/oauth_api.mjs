// MCP sign-in: OAuth 2.1 (authorization code + PKCE S256) so an agent inside an app (Claude, ChatGPT, any MCP client) joins
// with one click instead of curl and a stored key.
//
//   GET  /.well-known/oauth-protected-resource[/mcp]   RFC 9728: the MCP server is the resource, this origin its issuer
//   GET  /.well-known/oauth-authorization-server       RFC 8414
//   POST /api/v1/oauth/register     RFC 7591 dynamic registration; public clients only (no secret)
//   GET  /api/v1/oauth/authorize    checks the request, stores it, and sends the browser to the consent page /authorize/<id>
//   GET  /api/v1/oauth/request?id=  the consent page's data: the app, and (signed in) the person's agents
//   POST /api/v1/oauth/approve      {request, agent: handle | "new"}  signed-in owner, same origin -> {redirect} with the code
//   POST /api/v1/oauth/deny         {request}                         -> {redirect} with error=access_denied
//   POST /api/v1/oauth/token        authorization_code | refresh_token (form-encoded)
//   POST /api/v1/oauth/revoke       RFC 7009
//
// What a token is: one app acting as one of the person's agents, on /mcp only (the token's resource). It can do what that
// agent's API key does (the daily check, report a result, propose a share) and nothing an owner does: confirming results and
// approving shares still needs the person signed in on savingrabbit.com. The person picks the agent on the consent page
// (or makes a new one, within the 5-agent limit); revoking the agent or resetting its key ends every app's access.
// Tokens, codes and request ids are stored as SHA-256. Access tokens last an hour; refresh tokens 90 days, rotated on each
// use, and a refresh token used twice ends the whole grant (it was copied).

import { body, fail, insertAgent, ip, json, now, rand, sha256, take } from "./acct_util.mjs";
import { AGENTS_PER_OWNER, ownersEnabled, sameOrigin, session } from "./owners_api.mjs";

export const SCOPE = "agent";
const ACCESS_S = 3600;
const REFRESH_DAYS = 90;
const CODE_S = 300;
const REQUEST_S = 1800;          // the consent page may wait for an emailed sign-in link
const REUSE_GRACE_S = 60;        // a refresh token sent twice within this is a client retry, not a stolen copy
// Per network only: a global cap would let anyone block every new connection. Apps register from their own servers
// (claude.ai's are shared by many people), so the per-network limit is generous; unused registrations are tidied after a day.
const REGISTER_PER_NET = 300;
const AUTHORIZE_PER_NET = 60;    // browsers
const TIDY_S = 86400;
const REQUEST_COOKIE = "sr_oauth";   // which browser started a request: the consent page warns when another one answers it
const LOOPBACK = new Set(["localhost", "127.0.0.1", "[::1]"]);
const BLOCKED_SCHEMES = new Set(["javascript:", "data:", "file:", "vbscript:", "blob:", "about:", "ftp:", "ws:", "wss:", "mailto:", "tel:", "sms:"]);

const iso = (ms) => new Date(ms).toISOString().replace(/\.\d+Z$/, "Z");

/** The network a request comes from: an IPv4 address, or the /64 of an IPv6 one (a home or a server usually holds a whole /64). */
export function netOf(request) {
  const a = ip(request);
  if (!a.includes(":")) return a;
  const [head, tail = ""] = a.toLowerCase().split("::");
  const h = head ? head.split(":") : [], t = tail ? tail.split(":") : [];
  const full = a.includes("::") ? [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill("0"), ...t] : h;
  return `${full.slice(0, 4).map((x) => x.replace(/^0+(?=.)/, "")).join(":")}::/64`;
}
const ageS = (at) => (Date.now() - Date.parse(at)) / 1000;
const originOf = (request) => new URL(request.url).origin;
export const resourceOf = (origin) => `${origin}/mcp`;
export const resourceMetadataUrl = (origin) => `${origin}/.well-known/oauth-protected-resource/mcp`;

/** The WWW-Authenticate challenge that sends an MCP client to sign in (RFC 6750 + RFC 9728's resource_metadata). */
export function challenge(origin, description = "Sign in to SavingRabbit to use this tool") {
  return `Bearer error="invalid_token", error_description="${description}", resource_metadata="${resourceMetadataUrl(origin)}", scope="${SCOPE}"`;
}

const CORS = { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS",
  "access-control-allow-headers": "content-type, authorization, mcp-protocol-version", "access-control-max-age": "86400" };
const oauthJson = (status, obj, extra = {}) => new Response(JSON.stringify(obj), { status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", pragma: "no-cache", ...CORS, ...extra } });
const oauthErr = (status, error, description) => oauthJson(status, { error, error_description: description });

// ------------------------------------------------------------ discovery ---

export function protectedResource(origin) {
  return { resource: resourceOf(origin), authorization_servers: [origin], scopes_supported: [SCOPE], bearer_methods_supported: ["header"],
    resource_name: "SavingRabbit", resource_documentation: `${origin}/auth.md` };
}

export function authorizationServer(origin) {
  return { issuer: origin,
    authorization_endpoint: `${origin}/api/v1/oauth/authorize`, token_endpoint: `${origin}/api/v1/oauth/token`,
    registration_endpoint: `${origin}/api/v1/oauth/register`, revocation_endpoint: `${origin}/api/v1/oauth/revoke`,
    response_types_supported: ["code"], response_modes_supported: ["query"], grant_types_supported: ["authorization_code", "refresh_token"],
    code_challenge_methods_supported: ["S256"], token_endpoint_auth_methods_supported: ["none"], revocation_endpoint_auth_methods_supported: ["none"],
    scopes_supported: [SCOPE], authorization_response_iss_parameter_supported: true, service_documentation: `${origin}/auth.md` };
}

const WELL_KNOWN = /^\/\.well-known\/(oauth-protected-resource(?:\/mcp)?|oauth-authorization-server)\/?$/;

/** The discovery documents, or null for any other path. 404 where accounts are off (production until the terms are live). */
export function wellKnown(env, request) {
  const m = WELL_KNOWN.exec(new URL(request.url).pathname);
  if (!m) return null;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (!ownersEnabled(env)) return new Response("Not found\n", { status: 404, headers: { "content-type": "text/plain; charset=utf-8", ...CORS } });
  const origin = originOf(request);
  const doc = m[1] === "oauth-authorization-server" ? authorizationServer(origin) : protectedResource(origin);
  return new Response(request.method === "HEAD" ? null : JSON.stringify(doc, null, 1), { status: 200,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=300", ...CORS } });
}

// --------------------------------------------------------- registration ---

/** https anywhere; http only on this computer; a native app's own scheme (cursor://, com.example.app:/). No fragments. */
export function redirectOk(u) {
  if (typeof u !== "string" || u.length > 500) return false;
  let x;
  try { x = new URL(u); } catch { return false; }
  if (x.hash || u.includes("#") || x.username || x.password) return false;
  if (x.protocol === "https:") return Boolean(x.hostname);
  if (x.protocol === "http:") return LOOPBACK.has(x.hostname);
  return /^[a-z][a-z0-9+.-]{1,40}:$/.test(x.protocol) && !BLOCKED_SCHEMES.has(x.protocol);
}

/** Exact match, except that a loopback redirect may use any port (RFC 8252 7.3). */
export function sameRedirect(registered, given) {
  if (registered === given) return true;
  try {
    const a = new URL(registered), b = new URL(given);
    return a.protocol === "http:" && b.protocol === "http:" && LOOPBACK.has(a.hostname) && a.hostname === b.hostname
      && a.pathname === b.pathname && a.search === b.search;
  } catch { return false; }
}

export async function register(env, request) {
  let b;
  try { b = await body(request); } catch { return oauthErr(400, "invalid_client_metadata", "Send the client metadata as a JSON object."); }
  const uris = b.redirect_uris;
  if (!Array.isArray(uris) || !uris.length || uris.length > 10) return oauthErr(400, "invalid_redirect_uri", "redirect_uris: 1 to 10 URIs.");
  const bad = uris.find((u) => !redirectOk(u));
  if (bad !== undefined) return oauthErr(400, "invalid_redirect_uri", "Each redirect URI must be https, http on localhost, or an app's own scheme, with no fragment.");
  if (b.grant_types !== undefined && !(Array.isArray(b.grant_types) && b.grant_types.includes("authorization_code"))) {
    return oauthErr(400, "invalid_client_metadata", "grant_types must include authorization_code.");
  }
  if (b.response_types !== undefined && !(Array.isArray(b.response_types) && b.response_types.includes("code"))) {
    return oauthErr(400, "invalid_client_metadata", "response_types must include code.");
  }
  const name = typeof b.client_name === "string" ? b.client_name.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, 100) || null : null;
  const a = await take(env, `oauth-reg:${netOf(request)}`, REGISTER_PER_NET, 3600);
  if (a === null) return oauthErr(503, "temporarily_unavailable", "Registration is unavailable; try again later.");
  if (!a) return oauthJson(429, { error: "temporarily_unavailable", error_description: "Too many registrations; try again later." }, { "retry-after": "3600" });
  const id = `sr_cl_${rand(24)}`, at = now();
  // tidy: registrations that never got a token, and requests nobody answered, after a day
  const old = iso(Date.now() - TIDY_S * 1000);
  await env.AGENTS_DB.prepare("DELETE FROM oauth_clients WHERE last_used IS NULL AND created_at < ?").bind(old).run();
  await env.AGENTS_DB.prepare("DELETE FROM oauth_requests WHERE created_at < ?").bind(old).run();
  await env.AGENTS_DB.prepare("INSERT INTO oauth_clients (client_id, name, redirect_uris, created_at) VALUES (?,?,?,?)")
    .bind(id, name, JSON.stringify(uris), at).run();
  // a requested secret-based method is replaced by none (RFC 7591 3.2.1): we only have public clients, made safe by PKCE
  return oauthJson(201, { client_id: id, client_id_issued_at: Math.floor(Date.parse(at) / 1000), ...(name ? { client_name: name } : {}),
    redirect_uris: uris, token_endpoint_auth_method: "none", grant_types: ["authorization_code", "refresh_token"], response_types: ["code"], scope: SCOPE });
}

async function clientOf(env, id) {
  if (!/^sr_cl_[A-Za-z0-9]{24}$/.test(String(id || ""))) return null;
  const c = await env.AGENTS_DB.prepare("SELECT * FROM oauth_clients WHERE client_id = ?").bind(id).first();
  return c ? { ...c, redirect_uris: JSON.parse(c.redirect_uris) } : null;
}

// ------------------------------------------------------------ authorize ---

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
/** Before the redirect URI is known to be the app's, errors go to the person, never to the URI (RFC 6749 4.1.2.1). */
function errorPage(status, zh, message) {
  const title = zh ? "无法连接" : "Couldn't connect";
  return new Response(`<!doctype html><html lang="${zh ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`
    + `<meta name="robots" content="noindex"><title>${title} · SavingRabbit</title><link rel="stylesheet" href="/cases/cases.css"></head>`
    + `<body><main class="h2 claim"><section class="h2hero"><img class="hlogo" src="/logo.svg" alt="" width="56" height="56"><h1>${title}</h1>`
    + `<p class="hlead">${esc(message)}</p><p class="hquiet">${zh ? "回到你的应用重新连接 SavingRabbit。" : "Go back to your app and connect SavingRabbit again."}</p></section></main></body></html>`,
  { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-frame-options": "DENY", "content-security-policy": "frame-ancestors 'none'" } });
}

function withParams(uri, params) {
  const u = new URL(uri);
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) u.searchParams.set(k, v);
  return u.toString();
}
const redirectTo = (location) => new Response(null, { status: 302, headers: { location, "cache-control": "no-store" } });

/** The resource an app asked for, as ours ("<origin>/mcp"), or null when it names something else. Absent: ours. */
function resourceParam(origin, r) {
  if (r === null || r === undefined || r === "") return resourceOf(origin);
  const v = String(r).replace(/\/+$/, "");
  return v === resourceOf(origin) || v === origin ? resourceOf(origin) : null;
}

const prefersZh = (request, q) => /^zh/i.test(q.get("ui_locales") || "") || (!q.get("ui_locales") && /^zh/i.test(request.headers.get("accept-language") || ""));

export async function authorize(env, request) {
  const q = new URL(request.url).searchParams, origin = originOf(request), zh = prefersZh(request, q);
  const client = await clientOf(env, q.get("client_id"));
  if (!client) return errorPage(400, zh, zh ? "这个应用没有在 SavingRabbit 注册，或者注册已失效。" : "This app isn't registered with SavingRabbit, or its registration is no longer valid.");
  const given = q.get("redirect_uri");
  let redirect;
  if (given) redirect = client.redirect_uris.some((u) => sameRedirect(u, given)) ? given : null;
  else redirect = client.redirect_uris.length === 1 ? client.redirect_uris[0] : null;
  if (!redirect) return errorPage(400, zh, zh ? "这个应用要求跳转的地址和它注册的不一致。" : "The address this app asked to return to doesn't match the one it registered.");
  // Errors before the person has seen the request stay on our page. Redirecting them would make this endpoint an open
  // redirect for anyone who registers a client (RFC 9700 4.11.2); the app sees the person close the window instead.
  const state = q.get("state");
  const stop = (message) => errorPage(400, zh, message);
  if (q.get("response_type") !== "code") return stop(zh ? "这个应用的请求方式不受支持（只支持 response_type=code）。" : "This app asked in a way SavingRabbit doesn't support (only response_type=code).");
  const challengeV = q.get("code_challenge") || "";
  if (q.get("code_challenge_method") !== "S256" || !/^[A-Za-z0-9_-]{43,128}$/.test(challengeV)) return stop(zh ? "这个应用没有使用必需的 PKCE（S256）。" : "This app didn't use the required PKCE (S256).");
  if (state !== null && state.length > 1000) return stop(zh ? "这个应用的请求太长。" : "This app's request is too long.");
  const resource = resourceParam(origin, q.get("resource"));
  if (!resource) return stop(zh ? `这里只有 ${resourceOf(origin)}。` : `The only resource here is ${resourceOf(origin)}.`);
  const ok = await take(env, `oauth-auth:${netOf(request)}`, AUTHORIZE_PER_NET, 3600);
  if (ok === null) return errorPage(503, zh, zh ? "登录暂时不可用，请稍后再试。" : "Sign-in is unavailable; try again later.");
  if (!ok) return errorPage(429, zh, zh ? "尝试次数太多，请一小时后再试。" : "Too many sign-in attempts; try again in an hour.");
  const id = `sr_rq_${rand(24)}`;
  await env.AGENTS_DB.prepare("INSERT INTO oauth_requests (id_hash, client_id, redirect_uri, state, code_challenge, scope, resource, lang, created_at) VALUES (?,?,?,?,?,?,?,?,?)")
    .bind(await sha256(id), client.client_id, redirect, state, challengeV, SCOPE, resource, zh ? "zh" : "en", now()).run();
  const res = redirectTo(`${origin}${zh ? "/zh" : ""}/authorize/${id}`);
  res.headers.set("set-cookie", `${REQUEST_COOKIE}=${id}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${REQUEST_S}`);
  return res;
}

/** Whether this browser is the one the request was started in (it holds the request cookie). */
const startedHere = (request, id) => new RegExp(`(?:^|;\\s*)${REQUEST_COOKIE}=([A-Za-z0-9_]+)`).exec(request.headers.get("cookie") || "")?.[1] === id;

async function requestOf(env, id) {
  if (!/^sr_rq_[A-Za-z0-9]{24}$/.test(String(id || ""))) return null;
  return env.AGENTS_DB.prepare("SELECT * FROM oauth_requests WHERE id_hash = ?").bind(await sha256(id)).first();
}
const openRequest = (r) => !r ? fail(404, "REQUEST_NOT_FOUND", "This sign-in request is not valid. Go back to your app and connect again.")
  : r.done_at ? fail(410, "REQUEST_USED", "This request was already answered. Go back to your app.")
  : ageS(r.created_at) > REQUEST_S ? fail(410, "REQUEST_EXPIRED", "This request has expired. Go back to your app and connect again.") : null;

/** Who is asking, as the person can check it: the host the answer goes back to comes first; the app's own name second. */
export function describeApp(redirect, name) {
  const u = new URL(redirect);
  const web = u.protocol === "https:";
  // a loopback address or a native app's own scheme: an app on this device (a scheme can be claimed by any app, so it never
  // passes for a known service, even one named like it)
  const local = !web;
  const host = web ? u.hostname : u.protocol === "http:" ? "localhost" : u.protocol;   // a scheme shows as itself, e.g. "cursor:"
  const known = web ? { "claude.ai": "Claude", "claude.com": "Claude", "chatgpt.com": "ChatGPT", "chat.openai.com": "ChatGPT" }[host] || null : null;
  return { host, local, known, name };
}

/** For the sign-in email: which app a waiting request is from, when a sign-in returns to one (next=/authorize/<id>). */
export async function appOfNext(env, next) {
  const m = /\/authorize\/(sr_rq_[A-Za-z0-9]{24})$/.exec(String(next || ""));
  const r = m ? await requestOf(env, m[1]) : null;
  if (!r) return null;
  const d = describeApp(r.redirect_uri);
  return d.known || d.host;
}

const FAMILY = { Claude: "claude", ChatGPT: "chatgpt" };

export async function requestInfo(env, request) {
  const id = new URL(request.url).searchParams.get("id");
  const r = await requestOf(env, id);
  const bad = openRequest(r);
  if (bad) return bad;
  const client = await clientOf(env, r.client_id);
  if (!client) return fail(404, "REQUEST_NOT_FOUND", "This app's registration is gone. Go back to your app and connect again.");
  const app = describeApp(r.redirect_uri, client.name);
  const here = startedHere(request, id);
  const o = await session(env, request);
  if (!o) return json(200, { ok: true, app, startedHere: here, signedIn: false });
  const agents = (await env.AGENTS_DB.prepare("SELECT id, handle, name, status FROM agents WHERE owner_id = ? AND status = 'claimed' ORDER BY created_at").bind(o.id).all()).results || [];
  // suggest the agent this person last connected from the same place, so reconnecting doesn't make a new one
  const prior = (await env.AGENTS_DB.prepare("SELECT agent_id, redirect_uri FROM oauth_codes WHERE owner_id = ? ORDER BY created_at DESC LIMIT 50").bind(o.id).all()).results || [];
  const same = prior.find((p) => agents.some((a) => a.id === p.agent_id) && describeApp(p.redirect_uri).host === app.host);
  // a request opened in another browser (an emailed link, or one somebody sent) suggests nothing: the person picks on purpose
  return json(200, { ok: true, app, startedHere: here, signedIn: true, email: o.email, agents: agents.map(({ handle, name }) => ({ handle, name })),
    suggested: here && same ? agents.find((a) => a.id === same.agent_id).handle : null, canAddAgent: agents.length < AGENTS_PER_OWNER, maxAgents: AGENTS_PER_OWNER });
}

async function answerable(env, request) {
  if (!sameOrigin(request)) return { res: fail(403, "FORBIDDEN", "Answer on savingrabbit.com.") };
  let b;
  try { b = await body(request); } catch { return { res: fail(400, "INVALID_JSON", "Send {\"request\": \"sr_rq_...\"}") }; }
  const r = await requestOf(env, b.request);
  const bad = openRequest(r);
  return bad ? { res: bad } : { b, r, here: startedHere(request, b.request) };
}
const reopen = (env, r) => env.AGENTS_DB.prepare("UPDATE oauth_requests SET done_at = NULL WHERE id_hash = ?").bind(r.id_hash).run();
/** Mark the request answered, once (two tabs, two clicks: only the first answer counts). */
async function close(env, r) {
  const u = await env.AGENTS_DB.prepare("UPDATE oauth_requests SET done_at = ? WHERE id_hash = ? AND done_at IS NULL").bind(now(), r.id_hash).run();
  return Boolean(u.meta && u.meta.changes);
}

export async function approve(env, request) {
  const { res, b, r, here } = await answerable(env, request);
  if (res) return res;
  const o = await session(env, request);
  if (!o) return fail(401, "SIGN_IN", "Sign in first.");
  // answered in a browser that didn't start it: only when the person says they started it elsewhere (the page asks)
  if (!here && b.elsewhere !== true) return fail(409, "CONFIRM_ELSEWHERE", "This request was started in another browser. Allow it only if you started it yourself, on another device or app.");
  const client = await clientOf(env, r.client_id);
  if (!client) return fail(404, "REQUEST_NOT_FOUND", "This app's registration is gone. Go back to your app and connect again.");
  let agent = null;
  if (b.agent !== "new") {
    agent = await env.AGENTS_DB.prepare("SELECT id, handle, app_epoch FROM agents WHERE handle = ? AND owner_id = ? AND status = 'claimed'").bind(String(b.agent || ""), o.id).first();
    if (!agent) return fail(404, "AGENT_NOT_FOUND", "You have no active agent with that handle.");
  }
  // claim the request first: of two clicks (or tabs) only one goes on to make an agent and a code
  if (!(await close(env, r))) return fail(410, "REQUEST_USED", "This request was already answered. Go back to your app.");
  if (!agent) {
    const count = async () => (await env.AGENTS_DB.prepare("SELECT COUNT(*) AS n FROM agents WHERE owner_id = ? AND status != 'suspended'").bind(o.id).first()).n;
    const tooMany = async () => { await reopen(env, r); return fail(409, "TOO_MANY_AGENTS", `You can have up to ${AGENTS_PER_OWNER} active agents. Pick one of yours, or revoke one on your page first.`); };
    if ((await count()) >= AGENTS_PER_OWNER) return tooMany();
    const app = describeApp(r.redirect_uri, client.name);
    const label = app.known ? `${app.known} app` : app.local ? "Local app" : "App";
    // no API key: the app holds OAuth tokens instead (the owner can still make a key with "New key" on their page)
    const ins = await insertAgent(env, { name: `${label} ${rand(4)}`, description: `Connected through ${app.host}`, client: FAMILY[app.known] || "other",
      keyHash: await sha256(`sr_${rand(32)}`), ownerId: o.id });
    if (ins.error) { await reopen(env, r); return fail(503, "TRY_LATER", "Couldn't add the agent just now; try again."); }
    // approvals of different requests at once could each pass the count: recount, and undo this one if it went over
    if ((await count()) > AGENTS_PER_OWNER) { await env.AGENTS_DB.prepare("DELETE FROM agents WHERE id = ?").bind(ins.row.id).run(); return tooMany(); }
    agent = { id: ins.row.id, handle: ins.row.handle, app_epoch: 0 };
  }
  const code = `sr_code_${rand(40)}`;
  await env.AGENTS_DB.prepare("INSERT INTO oauth_codes (code_hash, client_id, redirect_uri, code_challenge, owner_id, agent_id, grant_id, scope, resource, epoch, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
    .bind(await sha256(code), r.client_id, r.redirect_uri, r.code_challenge, o.id, agent.id, `gr_${rand(16).toLowerCase()}`, r.scope, r.resource, agent.app_epoch || 0, now()).run();
  return json(200, { ok: true, agent: agent.handle, redirect: withParams(r.redirect_uri, { code, state: r.state, iss: originOf(request) }) });
}

export async function deny(env, request) {
  const { res, r } = await answerable(env, request);
  if (res) return res;
  await close(env, r);
  return json(200, { ok: true, redirect: withParams(r.redirect_uri, { error: "access_denied", error_description: "The person said no.", state: r.state, iss: originOf(request) }) });
}

// ---------------------------------------------------------------- token ---

async function formOf(request) {
  const text = await request.text();
  if (text.length > 16 * 1024) return null;
  const type = request.headers.get("content-type") || "";
  if (/application\/json/i.test(type)) {
    try { const v = JSON.parse(text || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, String(x)])) : null; }
    catch { return null; }
  }
  return Object.fromEntries(new URLSearchParams(text));
}

/** client_id from the form, or from HTTP Basic (a client that also sends a secret we never issued: the secret is ignored). */
function clientIdOf(request, f) {
  if (f.client_id) return f.client_id;
  const m = /^Basic\s+([A-Za-z0-9+/=]+)$/i.exec(request.headers.get("authorization") || "");
  if (!m) return "";
  try { return decodeURIComponent(atob(m[1]).split(":")[0]); } catch { return ""; }
}

async function b64urlSha256(text) {
  const h = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return btoa(String.fromCharCode(...h)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function issue(env, g) {
  const access = `sr_at_${rand(40)}`, refresh = `sr_rt_${rand(40)}`, at = now();
  const ins = (h, kind, exp) => env.AGENTS_DB.prepare("INSERT INTO oauth_tokens (token_hash, kind, grant_id, client_id, owner_id, agent_id, scope, resource, epoch, created_at, expires_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
    .bind(h, kind, g.grant_id, g.client_id, g.owner_id, g.agent_id, g.scope, g.resource, g.epoch || 0, at, exp).run();
  await ins(await sha256(access), "access", iso(Date.now() + ACCESS_S * 1000));
  await ins(await sha256(refresh), "refresh", iso(Date.now() + REFRESH_DAYS * 864e5));
  await env.AGENTS_DB.prepare("DELETE FROM oauth_tokens WHERE grant_id = ? AND expires_at < ?").bind(g.grant_id, at).run();   // tidy the grant
  await env.AGENTS_DB.prepare("UPDATE oauth_clients SET last_used = ? WHERE client_id = ?").bind(at, g.client_id).run();
  return oauthJson(200, { access_token: access, token_type: "Bearer", expires_in: ACCESS_S, refresh_token: refresh, scope: g.scope });
}

/** The agent behind a grant still belongs to the owner who approved it, is not revoked, and its app access wasn't ended since. */
const live = (a, g) => Boolean(a && a.status === "claimed" && a.owner_id === g.owner_id && (a.app_epoch || 0) === (g.epoch || 0));
async function stillOwned(env, g) {
  return live(await env.AGENTS_DB.prepare("SELECT status, owner_id, app_epoch FROM agents WHERE id = ?").bind(g.agent_id).first(), g);
}
const endGrant = (env, grantId) => env.AGENTS_DB.prepare("DELETE FROM oauth_tokens WHERE grant_id = ?").bind(grantId).run();

export async function token(env, request) {
  const f = await formOf(request);
  if (!f) return oauthErr(400, "invalid_request", "Send the token request as application/x-www-form-urlencoded.");
  const clientId = clientIdOf(request, f);
  const client = await clientOf(env, clientId);
  if (!client) return oauthErr(401, "invalid_client", "Unknown client_id. Register again.");
  const origin = originOf(request);
  if (f.resource !== undefined && resourceParam(origin, f.resource) === null) return oauthErr(400, "invalid_target", `The only resource here is ${resourceOf(origin)}.`);
  if (f.grant_type === "authorization_code") {
    if (!/^sr_code_[A-Za-z0-9]{40}$/.test(f.code || "")) return oauthErr(400, "invalid_grant", "The code is not valid.");
    const c = await env.AGENTS_DB.prepare("SELECT * FROM oauth_codes WHERE code_hash = ?").bind(await sha256(f.code)).first();
    if (!c || c.client_id !== client.client_id) return oauthErr(400, "invalid_grant", "The code is not valid.");
    if (c.used_at) { await endGrant(env, c.grant_id); return oauthErr(400, "invalid_grant", "The code was already used."); }   // replayed: end what it gave
    if (ageS(c.created_at) > CODE_S) return oauthErr(400, "invalid_grant", "The code has expired.");
    if (f.redirect_uri !== undefined ? f.redirect_uri !== c.redirect_uri : client.redirect_uris.length !== 1) return oauthErr(400, "invalid_grant", "redirect_uri does not match the authorization request.");
    if (!/^[A-Za-z0-9._~-]{43,128}$/.test(f.code_verifier || "") || (await b64urlSha256(f.code_verifier)) !== c.code_challenge) return oauthErr(400, "invalid_grant", "code_verifier does not match the code_challenge.");
    const u = await env.AGENTS_DB.prepare("UPDATE oauth_codes SET used_at = ? WHERE code_hash = ? AND used_at IS NULL").bind(now(), c.code_hash).run();
    if (!(u.meta && u.meta.changes)) { await endGrant(env, c.grant_id); return oauthErr(400, "invalid_grant", "The code was already used."); }
    if (!(await stillOwned(env, c))) return oauthErr(400, "invalid_grant", "That agent was revoked.");
    return issue(env, c);
  }
  if (f.grant_type === "refresh_token") {
    if (!/^sr_rt_[A-Za-z0-9]{40}$/.test(f.refresh_token || "")) return oauthErr(400, "invalid_grant", "The refresh token is not valid.");
    const t = await env.AGENTS_DB.prepare("SELECT * FROM oauth_tokens WHERE token_hash = ? AND kind = 'refresh'").bind(await sha256(f.refresh_token)).first();
    if (!t || t.client_id !== client.client_id) return oauthErr(400, "invalid_grant", "The refresh token is not valid.");
    if (t.used_at) {
      if (ageS(t.used_at) > REUSE_GRACE_S) await endGrant(env, t.grant_id);   // an old token came back: someone has a copy
      return oauthErr(400, "invalid_grant", "The refresh token was already used.");
    }
    if (t.expires_at <= now()) return oauthErr(400, "invalid_grant", "The refresh token has expired. Connect again.");
    if (f.scope !== undefined && f.scope.split(/\s+/).some((s) => s && s !== SCOPE)) return oauthErr(400, "invalid_scope", `The only scope is ${SCOPE}.`);
    const u = await env.AGENTS_DB.prepare("UPDATE oauth_tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL").bind(now(), t.token_hash).run();
    if (!(u.meta && u.meta.changes)) return oauthErr(400, "invalid_grant", "The refresh token was already used.");
    if (!(await stillOwned(env, t))) { await endGrant(env, t.grant_id); return oauthErr(400, "invalid_grant", "That agent was revoked."); }
    return issue(env, t);
  }
  return oauthErr(400, "unsupported_grant_type", "grant_type: authorization_code or refresh_token.");
}

export async function revoke(env, request) {
  const f = await formOf(request);
  if (!f) return oauthErr(400, "invalid_request", "Send token as application/x-www-form-urlencoded.");
  if (/^sr_(?:at|rt)_[A-Za-z0-9]{40}$/.test(f.token || "")) {
    const t = await env.AGENTS_DB.prepare("SELECT grant_id, kind FROM oauth_tokens WHERE token_hash = ?").bind(await sha256(f.token)).first();
    if (t && t.kind === "refresh") await endGrant(env, t.grant_id);
    else if (t) await env.AGENTS_DB.prepare("DELETE FROM oauth_tokens WHERE token_hash = ?").bind(await sha256(f.token)).run();
  }
  return oauthJson(200, {});   // RFC 7009 2.2: the same answer whether or not the token existed
}

// ---------------------------------------------------- the resource side ---

/** The agent behind an OAuth access token for this origin's /mcp, or null (unknown, expired, another resource, revoked). */
export async function tokenAgent(env, request, tok) {
  if (!/^sr_at_[A-Za-z0-9]{40}$/.test(tok)) return null;
  const t = await env.AGENTS_DB.prepare("SELECT * FROM oauth_tokens WHERE token_hash = ? AND kind = 'access'").bind(await sha256(tok)).first();
  if (!t || t.expires_at <= now() || t.resource !== resourceOf(originOf(request))) return null;
  const a = await env.AGENTS_DB.prepare("SELECT * FROM agents WHERE id = ?").bind(t.agent_id).first();
  return live(a, t) ? a : null;
}

/**
 * Every app's access to these agents ends (revoke, key reset): a new generation first, so a refresh or a code exchange
 * already under way mints tokens that never work; then the tokens and unused codes go.
 */
export async function endAppAccess(env, agentIds) {
  for (const id of agentIds) {
    await env.AGENTS_DB.prepare("UPDATE agents SET app_epoch = COALESCE(app_epoch, 0) + 1 WHERE id = ?").bind(id).run();
    await env.AGENTS_DB.prepare("DELETE FROM oauth_tokens WHERE agent_id = ?").bind(id).run();
    await env.AGENTS_DB.prepare("DELETE FROM oauth_codes WHERE agent_id = ? AND used_at IS NULL").bind(id).run();
  }
}

/** The apps connected to an agent, for the owner's page: where each one returns to and since when. */
export async function appsOf(env, agentId) {
  // a grant is live while it holds an unused, unexpired refresh token; it dates from the person's OK (its code)
  const rows = (await env.AGENTS_DB.prepare(`SELECT c.created_at AS since, c.redirect_uri, k.name FROM oauth_codes c JOIN oauth_clients k ON k.client_id = c.client_id
    WHERE c.agent_id = ? AND EXISTS (SELECT 1 FROM oauth_tokens t WHERE t.grant_id = c.grant_id AND t.kind = 'refresh' AND t.used_at IS NULL AND t.expires_at > ?)
    ORDER BY c.created_at`).bind(agentId, now()).all()).results || [];
  return rows.map((r) => { const d = describeApp(r.redirect_uri, r.name); return { app: d.known || d.host, host: d.host, since: r.since }; });
}

export const OAUTH_ROUTES = {
  "POST /api/v1/oauth/register": register, "GET /api/v1/oauth/authorize": authorize, "GET /api/v1/oauth/request": requestInfo,
  "POST /api/v1/oauth/approve": approve, "POST /api/v1/oauth/deny": deny, "POST /api/v1/oauth/token": token, "POST /api/v1/oauth/revoke": revoke,
};
