// savingrabbit-ratelimit: a strict per-key rate limiter for POST /api/submit.
// One Durable Object per key (the salted hash of the submitter's IP). A Durable Object handles one event at a time,
// and storage get/put inside one fetch() is protected by its input gate, so check-and-increment is atomic: concurrent
// submissions from one IP cannot both pass (KV and the Rate Limiting binding are approximate; this is not).
// The savingrabbit Pages project binds the class as SUBMIT_LIMITER (script_name = "savingrabbit-ratelimit").

export class SubmitLimiter {
  constructor(state) {
    this.state = state;
  }

  /** GET /take?limit=N&window=S -> {ok, remaining, resetAt}. Fixed window that starts at the first hit. */
  async fetch(request) {
    const url = new URL(request.url);
    const limit = Number(url.searchParams.get("limit"));
    const windowS = Number(url.searchParams.get("window"));
    if (!Number.isInteger(limit) || limit < 1 || limit > 1000 || !Number.isInteger(windowS) || windowS < 1 || windowS > 86400) {
      return Response.json({ error: "INVALID_PARAMETER" }, { status: 400 });
    }
    const now = Date.now();
    let w = await this.state.storage.get("w");
    if (!w || now >= w.resetAt) w = { count: 0, resetAt: now + windowS * 1000 };
    const ok = w.count < limit;
    if (ok) w.count += 1;
    await this.state.storage.put("w", w);
    if (ok && w.count === 1) await this.state.storage.setAlarm(w.resetAt + 60_000);   // tidy up after the window
    return Response.json({ ok, remaining: Math.max(0, limit - w.count), resetAt: w.resetAt });
  }

  async alarm() {
    const w = await this.state.storage.get("w");
    if (!w || Date.now() >= w.resetAt) await this.state.storage.deleteAll();
  }
}

export default {
  fetch() {
    return new Response("savingrabbit-ratelimit: Durable Object host for /api/submit. No public routes.\n", { status: 404 });
  },
};
