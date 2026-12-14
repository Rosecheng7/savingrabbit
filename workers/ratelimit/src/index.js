// savingrabbit-ratelimit: a strict per-key rate limiter for POST /api/submit and /api/feedback, and the per-case feedback counters.
// One Durable Object per key (the salted hash of the submitter's IP). A Durable Object handles one event at a time,
// and storage get/put inside one fetch() is protected by its input gate, so check-and-increment is atomic: concurrent
// submissions from one IP cannot both pass (KV and the Rate Limiting binding are approximate; this is not).
// The savingrabbit Pages project binds the class as SUBMIT_LIMITER (script_name = "savingrabbit-ratelimit").

export { SubmitLimiter, CaseFeedback } from "./limiters.js";
export { Mailer } from "./mailer.js";

export default {
  fetch() {
    return new Response("savingrabbit-ratelimit: Durable Object host for /api/submit and /api/feedback. No public routes.\n", { status: 404 });
  },
};
