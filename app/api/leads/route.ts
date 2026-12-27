import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import { LOAN_TYPES, type LoanType } from "@/lib/site";
import { LeadModel } from "@/models/Lead";

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Invalid request.");
  const { name, phone, loanType, consent, submissionId, website_url } = body as Record<string, unknown>;

  const cleanName = typeof name === "string" ? name.trim() : "";
  const digits = typeof phone === "string" ? phone.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, "") : "";

  if (cleanName.length < 2 || cleanName.length > 80) return fail("Please enter your name.");
  if (!/^[6-9]\d{9}$/.test(digits)) return fail("Please enter a valid 10-digit mobile number.");
  if (!LOAN_TYPES.some((t) => t === loanType)) return fail("Please choose a loan type.");
  if (consent !== true) return fail("Please agree to be contacted.");

  if (typeof submissionId !== "string" || !/^[a-z0-9-]{8,64}$/.test(submissionId)) return fail("Please reload the page and try again.");

  try {
    await connectDb();
    await LeadModel.updateOne(
      { submissionId },
      {
        $setOnInsert: {
          name: cleanName,
          phone: digits,
          loanType: loanType as LoanType,
          consentAt: new Date(),
          // hidden field was filled: still saved, only flagged, so a real customer is never dropped
          suspectedSpam: Boolean(website_url),
        },
      },
      { upsert: true, runValidators: true },
    );
  } catch (err) {
    console.error("Lead save failed:", submissionId, err instanceof Error ? err.message : err);
    return fail("We couldn't save your enquiry. Please try again.", 500);
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
