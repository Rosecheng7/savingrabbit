// Mailer: sends exactly one kind of message, a SavingRabbit sign-in link. Reached only through a service binding from the
// savingrabbit Pages project (RPC entrypoint; this Worker has no public route). The template lives here, so a caller can't
// make it send anything else: it chooses the recipient, the language and a link that must point at savingrabbit.
import { WorkerEntrypoint } from "cloudflare:workers";
import { signInMessage } from "./signin_message.js";

export class Mailer extends WorkerEntrypoint {
  /** -> {ok: true, id} | {ok: false, code}. Never throws across the binding. */
  async signIn(args) {
    let msg;
    try { msg = signInMessage(args || {}); } catch (e) { return { ok: false, code: "INVALID" }; }
    try {
      const r = await this.env.EMAIL.send(msg);
      return { ok: true, id: r && r.messageId ? r.messageId : null };
    } catch (e) {
      return { ok: false, code: String((e && e.code) || "SEND_FAILED") };
    }
  }
}
