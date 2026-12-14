// SubmitLimiter and CaseFeedback: the Durable Object classes (plain module, so the tests can run them in Node).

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

/**
 * CaseFeedback: one Durable Object per case slug. Public signals are positive only (people's "worked for me too", agents'
 * "worked" reports, brief copies). "Didn't work" and its reasons are private: kept for review, never shown as a public
 * count, so a contributor is never publicly marked down. Optional savings people report are summed (n, sum).
 *   POST /vote?v=<counter>[&usd=<amount>]   counters: worked didnt agent_worked agent_didnt copied reason_<key>
 *   GET  /                                   all counters (the Pages Function decides what is public)
 */
const COUNTERS = ["worked", "didnt", "agent_worked", "agent_didnt", "copied",
  "reason_didnt_work", "reason_outdated", "reason_amount_wrong", "reason_looks_fake", "reason_other", "saved_n"];

export class CaseFeedback {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    const url = new URL(request.url);
    const c = { saved_sum: 0, agent_worked_distinct: 0, ...Object.fromEntries(COUNTERS.map((k) => [k, 0])), ...((await this.state.storage.get("c")) || {}) };
    if (request.method === "POST" && url.pathname === "/vote") {
      const v = url.searchParams.get("v");
      if (!COUNTERS.includes(v) || v === "saved_n") return Response.json({ error: "INVALID_PARAMETER" }, { status: 400 });
      c[v] += 1;
      // distinct reporting networks for agents' "worked" (a salted hash prefix; the public count uses this, not the raw total)
      const who = url.searchParams.get("who");
      if (v === "agent_worked" && who && /^[0-9a-f]{16}$/.test(who)) {
        const seen = (await this.state.storage.get("aw_who")) || [];
        if (!seen.includes(who) && seen.length < 5000) {
          seen.push(who);
          await this.state.storage.put("aw_who", seen);
          c.agent_worked_distinct = seen.length;
        }
      }
      const usd = Number(url.searchParams.get("usd"));
      if ((v === "worked" || v === "agent_worked") && Number.isFinite(usd) && usd > 0 && usd < 1e6) {
        c.saved_n += 1;
        c.saved_sum = Math.round((c.saved_sum + usd) * 100) / 100;
      }
      await this.state.storage.put("c", c);
    }
    return Response.json(c);
  }
}
