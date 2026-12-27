/**
 * Keeps an enquiry in this browser until the server confirms it is saved,
 * so a network or database failure does not lose it.
 */
const KEY = "kn-pending-enquiries";
const MAX_AGE = 24 * 60 * 60 * 1000;

export type Enquiry = { name: string; phone: string; loanType: string; consent: boolean; website_url: string };
type Pending = Enquiry & { submissionId: string; queuedAt: number };
export type SendResult = { ok: true } | { ok: false; retry: boolean; message: string };

function read(): Pending[] {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) ?? "[]") as Pending[];
    return list.filter((p) => Date.now() - p.queuedAt < MAX_AGE);
  } catch {
    return [];
  }
}

function write(list: Pending[]) {
  try {
    if (list.length) localStorage.setItem(KEY, JSON.stringify(list));
    else localStorage.removeItem(KEY);
  } catch {
    // storage blocked: sending still works, only the backup is lost
  }
}

/** Pressing send again with the same details reuses the id, so no duplicate lead is created. */
export function queue(enquiry: Enquiry): Pending {
  const list = read();
  const same = list.find((p) => p.phone === enquiry.phone && p.loanType === enquiry.loanType && p.name === enquiry.name);
  if (same) return same;
  const pending = {
    ...enquiry,
    submissionId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`,
    queuedAt: Date.now(),
  };
  write([...list, pending]);
  return pending;
}

export async function send(pending: Pending): Promise<SendResult> {
  const fallback = "Your enquiry has not reached us yet. Please check your connection and press send again.";
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pending),
      signal: AbortSignal.timeout(20_000),
    });
    const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    const saved = res.ok && body.ok === true;
    const invalid = res.status === 400; // resending the same data cannot succeed
    if (saved || invalid) write(read().filter((p) => p.submissionId !== pending.submissionId));
    return saved ? { ok: true } : { ok: false, retry: !invalid, message: body.error ?? fallback };
  } catch {
    return { ok: false, retry: true, message: fallback };
  }
}

export async function flush() {
  for (const pending of read()) await send(pending);
}
