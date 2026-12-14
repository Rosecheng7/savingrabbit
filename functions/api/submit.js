// POST /api/submit: case submissions into the pipeline's submissions table. Closed unless SUBMISSIONS_OPEN=true.
export { submit as onRequest } from "../../lib/submit_api.mjs";
