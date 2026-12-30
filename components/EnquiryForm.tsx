"use client";

import { useEffect, useState, type FormEvent } from "react";
import { flush, queue, send } from "@/lib/outbox";
import { LOAN_TYPES } from "@/lib/site";
import { BUTTON, GRADIENT } from "./ui";

export const SELECT_EVENT = "enquiry:select";

type Status = { state: "idle" | "sending" | "sent" } | { state: "error"; message: string };

const FIELD = "mt-1 h-12 w-full rounded-md border border-white/15 bg-ink px-3 text-base text-white placeholder:text-white/40";

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [loanType, setLoanType] = useState<string>(LOAN_TYPES[0]);

  // Lets other sections pre-select a loan type
  useEffect(() => {
    const onSelect = (e: Event) => {
      setLoanType((e as CustomEvent<string>).detail);
      setStatus({ state: "idle" });
    };
    window.addEventListener(SELECT_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_EVENT, onSelect);
  }, []);

  // Resend anything that failed earlier: on page load and when the connection returns
  useEffect(() => {
    void flush();
    window.addEventListener("online", flush);
    return () => window.removeEventListener("online", flush);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const field = (key: string) => String(data.get(key) ?? "").trim();
    setStatus({ state: "sending" });
    const result = await send(
      queue({
        name: field("name"),
        phone: field("phone"),
        loanType: field("loanType"),
        consent: data.get("consent") === "on",
        website_url: field("website_url"),
      }),
    );
    setStatus(result.ok ? { state: "sent" } : { state: "error", message: result.message });
  }

  return (
    <div id="enquire" className={`scroll-mt-6 rounded-lg p-0.5 ${GRADIENT}`}>
      <div className="rounded-md bg-surface p-5 sm:p-6">
        {status.state === "sent" ? (
          <p role="status" className="py-10 text-center">
            <strong className="block text-xl text-gold">Enquiry received</strong>
            <span className="mt-2 block text-mist">We will call you on the number you gave.</span>
          </p>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <div>
              <h2 className="text-gold text-bold text-2xl text-center"> Get 100% free Loan Guidance Here!</h2>
            </div>
            <label className="block text-sm text-mist">
              Your name
              <input name="name" required minLength={2} maxLength={80} autoComplete="name" className={FIELD} />
            </label>
            <label className="block text-sm text-mist">
              Mobile number
              <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="10-digit number" className={FIELD} />
            </label>
            <label className="block text-sm text-mist">
              What do you need?
              <select name="loanType" value={loanType} onChange={(e) => setLoanType(e.target.value)} className={FIELD}>
                {LOAN_TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            {/* honeypot: people never see this, bots tend to fill it */}
            <input name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label className="flex gap-3 text-sm text-mist">
              <input name="consent" type="checkbox" required className="mt-0.5 size-4 shrink-0 accent-gold" />
              I agree that K&amp;N Finance may contact me about this enquiry.
            </label>
            {status.state === "error" && <p role="alert" className="text-sm text-red-300">{status.message}</p>}
            <button type="submit" disabled={status.state === "sending"} className={`${BUTTON} w-full disabled:opacity-60`}>
              {status.state === "sending" ? "Sending…" : "Request a callback"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
