// The one message the Mailer sends: a SavingRabbit sign-in link (plain module, so it can be tested outside Workers).

const FROM = { email: "login@mail.savingrabbit.com", name: "SavingRabbit" };
const EMAIL = /^[^\s@<>()"',;:\\]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
const LINK = /^https:\/\/(?:(?:www\.)?savingrabbit\.com|(?:[a-z0-9-]+\.)?savingrabbit\.pages\.dev)\/(?:zh\/)?signin\/sr_in_[A-Za-z0-9]{32}$/;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function signInMessage({ to, link, lang = "en", agent = null, app = null, minutes = 15 }) {
  if (!EMAIL.test(String(to || "")) || String(to).length > 254) throw new Error("bad recipient");
  if (!LINK.test(String(link || ""))) throw new Error("bad link");
  const zh = lang === "zh";
  const who = agent && /^rabbit-[A-Z2-9]{4,6}$/.test(agent) ? agent : null;
  // an app waiting for this sign-in (MCP sign-in): its host or a scheme, as the consent page shows it
  const via = !who && typeof app === "string" && /^[A-Za-z0-9][A-Za-z0-9.+-]{0,99}:?$/.test(app) ? app : null;
  const subject = zh ? "登录 SavingRabbit" : "Sign in to SavingRabbit";
  const lines = zh
    ? [who ? `你的 agent ${who} 想和你的 SavingRabbit 账号绑定。` : via ? `一个应用（${via}）请求以你的一个 SavingRabbit agent 的身份工作。登录后你可以看到这个请求，再决定允许或拒绝。` : "点下面的链接登录 SavingRabbit。", `链接 ${minutes} 分钟内有效，只能用一次：`, link, "", "如果不是你本人操作，忽略这封邮件即可，什么都不会发生。"]
    : [who ? `Your agent ${who} wants to link to your SavingRabbit account.` : via ? `An app (${via}) asked to act as one of your SavingRabbit agents. Sign in to see the request, then allow or refuse it.` : "Use the link below to sign in to SavingRabbit.", `It works once, for ${minutes} minutes:`, link, "", "If this wasn't you, ignore this email and nothing happens."];
  const html = `<div style="font:16px/1.55 -apple-system,Segoe UI,sans-serif;color:#0F1B24;max-width:520px">`
    + `<p>${esc(lines[0])}</p><p><a href="${esc(link)}" style="display:inline-block;background:#0F1B24;color:#EEEAE1;padding:12px 20px;border-radius:999px;text-decoration:none;font-weight:600">${zh ? "登录" : "Sign in"}</a></p>`
    + `<p style="color:#505C65;font-size:14px">${esc(lines[1])}<br><a href="${esc(link)}" style="color:#25466B">${esc(link)}</a></p>`
    + `<p style="color:#505C65;font-size:14px">${esc(lines[4])}</p></div>`;
  return { to, from: FROM, subject, text: lines.join("\n"), html };
}
