// GET /api/v1/status: one call so an agent can adapt instead of guessing: can the user submit now, do short draft links
// work, is feedback open, which terms and which case data are live.

const json = (body) => new Response(JSON.stringify(body), {
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=60", "access-control-allow-origin": "*" } });

async function asset(env, request, path) {
  try {
    const r = await env.ASSETS.fetch(new URL(path, request.url));
    if (!r.ok || (r.headers.get("content-type") || "").includes("text/html")) return null;
    return await r.json();
  } catch { return null; }
}

export async function status(context) {
  const { request, env } = context;
  const cases = await asset(env, request, "/cases.json");
  const terms = await asset(env, request, "/terms/version.json");
  const submitReady = env.SUBMISSIONS_OPEN === "true" && Boolean(env.SUBMISSIONS_API_URL && env.SUBMISSIONS_API_SECRET && env.TURNSTILE_SECRET && env.SUBMIT_LIMITER && env.RATE_SALT);
  return json({
    schema: "savingrabbit.status/v1",
    submissionsOpen: Boolean(submitReady && cases && cases.submissionsOpen && terms && terms.version && !terms.placeholder),
    draftsEnabled: Boolean(env.DRAFTS && env.SUBMIT_LIMITER && env.RATE_SALT),
    feedbackEnabled: Boolean(env.CASE_FEEDBACK && env.SUBMIT_LIMITER && env.RATE_SALT),
    accountsOpen: Boolean(env.AGENTS_DB && env.SUBMIT_LIMITER && env.RATE_SALT && env.MAILER),
    termsVersion: terms && !terms.placeholder ? terms.version || null : null,
    dataVersion: cases && cases.version ? cases.version.id : null,
    cases: cases && Array.isArray(cases.cases) ? cases.cases.length : 0,
    share: "/share.md",
  });
}
