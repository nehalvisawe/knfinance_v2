/** EMI maths and Indian-rupee formatting. Pure functions, no dependency on the rest of the app. */

export const EMI_LIMITS = {
  amount: { min: 10_000, max: 100_000_000 }, // ₹10,000 to ₹10 crore
  rate: { min: 0, max: 40 }, // % per year
  years: { min: 1, max: 30 },
  months: { min: 1, max: 360 },
} as const;

export type EmiResult = {
  emi: number;
  totalInterest: number;
  totalPayment: number;
  /** Share of total repayment that is principal, 0 to 1 */
  principalShare: number;
};

/**
 * Reducing-balance EMI: P × r × (1 + r)^n / ((1 + r)^n − 1)
 * where r is the monthly rate (annual % / 12 / 100) and n is the number of months.
 * Returns null for any input that cannot produce a meaningful result.
 */
export function calculateEmi(principal: number, annualRatePercent: number, months: number): EmiResult | null {
  if (![principal, annualRatePercent, months].every(Number.isFinite)) return null;
  if (principal <= 0 || annualRatePercent < 0 || !Number.isInteger(months) || months < 1) return null;

  const r = annualRatePercent / 12 / 100;
  const emi = r === 0 ? principal / months : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  if (!Number.isFinite(emi)) return null;

  const totalPayment = emi * months;
  return { emi, totalInterest: totalPayment - principal, totalPayment, principalShare: principal / totalPayment };
}

const rupees = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatRupees = (n: number) => rupees.format(Math.round(n));
