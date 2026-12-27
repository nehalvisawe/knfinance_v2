"use client";

import { useId, useState } from "react";
import { calculateEmi, EMI_LIMITS, formatRupees } from "@/lib/emi";
import { BUTTON, CONTAINER, GRADIENT, Heading } from "./ui";

type Unit = "years" | "months";

const FIELD = "mt-1 h-12 w-full rounded-md border border-white/15 bg-ink px-3 text-base text-white aria-[invalid=true]:border-red-400";
const SLIDER = "mt-3 w-full accent-gold";

const parse = (value: string) => (value.trim() === "" ? NaN : Number(value.replace(/,/g, "")));
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function EmiCalculator() {
  const uid = useId();
  // Starting values are only an illustration. Visitors change them to match their own offer.
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("10");
  const [unit, setUnit] = useState<Unit>("years");

  const a = parse(amount);
  const r = parse(rate);
  const t = parse(tenure);
  const tLimit = EMI_LIMITS[unit];

  const errors = {
    amount: a >= EMI_LIMITS.amount.min && a <= EMI_LIMITS.amount.max ? "" : `Enter an amount between ${formatRupees(EMI_LIMITS.amount.min)} and ${formatRupees(EMI_LIMITS.amount.max)}.`,
    rate: r >= EMI_LIMITS.rate.min && r <= EMI_LIMITS.rate.max ? "" : `Enter a rate between ${EMI_LIMITS.rate.min}% and ${EMI_LIMITS.rate.max}%.`,
    tenure: Number.isInteger(t) && t >= tLimit.min && t <= tLimit.max ? "" : `Enter a whole number of ${unit} between ${tLimit.min} and ${tLimit.max}.`,
  };
  const valid = !errors.amount && !errors.rate && !errors.tenure;
  const result = valid ? calculateEmi(a, r, unit === "years" ? t * 12 : t) : null;

  function switchUnit(next: Unit) {
    if (next === unit) return;
    if (Number.isInteger(t)) {
      setTenure(String(next === "months" ? clamp(t * 12, 1, EMI_LIMITS.months.max) : clamp(Math.round(t / 12), 1, EMI_LIMITS.years.max)));
    }
    setUnit(next);
  }

  const principalPct = result ? Math.round(result.principalShare * 100) : 0;

  return (
    <section id="emi" className={`${CONTAINER} py-16 lg:py-24`}>
      <Heading lead="EMI" accent="calculator">
        Estimate your monthly instalment before you apply.
      </Heading>

      <div className="mt-10 grid gap-8 lg:grid-cols-[3fr_2fr]">
        <form className="space-y-6 rounded-lg border border-white/10 bg-surface p-6" onSubmit={(e) => e.preventDefault()} noValidate>
          {/* Loan amount */}
          <div>
            <label htmlFor={`${uid}-amount`} className="font-bold">Loan amount (₹)</label>
            <input
              id={`${uid}-amount`}
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d,]/g, ""))}
              inputMode="numeric"
              autoComplete="off"
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={`${uid}-amount-note`}
              className={FIELD}
            />
            <input
              type="range"
              aria-label="Loan amount slider"
              min={100_000}
              max={20_000_000}
              step={50_000}
              value={clamp(Number.isFinite(a) ? a : 100_000, 100_000, 20_000_000)}
              onChange={(e) => setAmount(e.target.value)}
              className={SLIDER}
            />
            <p id={`${uid}-amount-note`} className={`mt-1 text-sm ${errors.amount ? "text-red-300" : "text-mist"}`}>
              {errors.amount || formatRupees(a)}
            </p>
          </div>

          {/* Interest rate */}
          <div>
            <label htmlFor={`${uid}-rate`} className="font-bold">Interest rate (% per year)</label>
            <input
              id={`${uid}-rate`}
              value={rate}
              onChange={(e) => setRate(e.target.value.replace(/[^\d.]/g, ""))}
              inputMode="decimal"
              autoComplete="off"
              aria-invalid={Boolean(errors.rate)}
              aria-describedby={`${uid}-rate-note`}
              className={FIELD}
            />
            <input
              type="range"
              aria-label="Interest rate slider"
              min={1}
              max={30}
              step={0.1}
              value={clamp(Number.isFinite(r) ? r : 1, 1, 30)}
              onChange={(e) => setRate(e.target.value)}
              className={SLIDER}
            />
            <p id={`${uid}-rate-note`} className={`mt-1 text-sm ${errors.rate ? "text-red-300" : "text-mist"}`}>{errors.rate}</p>
          </div>

          {/* Tenure */}
          <div>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor={`${uid}-tenure`} className="font-bold">Loan tenure</label>
              <div className="flex rounded-md border border-white/15 p-0.5 text-sm" role="group" aria-label="Tenure unit">
                {(["years", "months"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    aria-pressed={unit === u}
                    onClick={() => switchUnit(u)}
                    className={`rounded px-3 py-1 font-bold capitalize ${unit === u ? `${GRADIENT} text-ink` : "text-mist"}`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>
            <input
              id={`${uid}-tenure`}
              value={tenure}
              onChange={(e) => setTenure(e.target.value.replace(/\D/g, ""))}
              inputMode="numeric"
              autoComplete="off"
              aria-invalid={Boolean(errors.tenure)}
              aria-describedby={`${uid}-tenure-note`}
              className={FIELD}
            />
            <input
              type="range"
              aria-label="Loan tenure slider"
              min={tLimit.min}
              max={tLimit.max}
              step={1}
              value={clamp(Number.isFinite(t) ? t : tLimit.min, tLimit.min, tLimit.max)}
              onChange={(e) => setTenure(e.target.value)}
              className={SLIDER}
            />
            <p id={`${uid}-tenure-note`} className={`mt-1 text-sm ${errors.tenure ? "text-red-300" : "text-mist"}`}>{errors.tenure}</p>
          </div>
        </form>

        <div className="flex flex-col rounded-lg border border-gold/40 bg-surface p-6" aria-live="polite">
          {result ? (
            <>
              <p className="text-mist">Monthly EMI</p>
              <p className="mt-1 text-4xl font-black text-gold sm:text-5xl">{formatRupees(result.emi)}</p>

              <dl className="mt-6 space-y-3">
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-mist">Principal amount</dt>
                  <dd className="font-bold">{formatRupees(a)}</dd>
                </div>
                <div className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <dt className="text-mist">Total interest payable</dt>
                  <dd className="font-bold">{formatRupees(result.totalInterest)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-mist">Total repayment amount</dt>
                  <dd className="font-bold">{formatRupees(result.totalPayment)}</dd>
                </div>
              </dl>

              <div className="mt-6" role="img" aria-label={`${principalPct}% of your repayment is principal and ${100 - principalPct}% is interest`}>
                <div className="flex h-3 overflow-hidden rounded-full bg-raised">
                  <span className={GRADIENT} style={{ width: `${principalPct}%` }} />
                </div>
                <p className="mt-2 flex justify-between text-xs text-mist">
                  <span>Principal {principalPct}%</span>
                  <span>Interest {100 - principalPct}%</span>
                </p>
              </div>
            </>
          ) : (
            <p className="py-10 text-center text-mist">Correct the highlighted fields to see your EMI.</p>
          )}

          <p className="mt-6 text-sm text-mist/80">
            An estimate using the reducing-balance method. Your actual EMI depends on the lender&apos;s rate, fees and terms.
          </p>
          <a href="#enquire" className={`${BUTTON} mt-4 w-full`}>Discuss your loan with us</a>
        </div>
      </div>
    </section>
  );
}
