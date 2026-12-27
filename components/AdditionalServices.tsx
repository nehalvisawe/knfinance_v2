"use client";

import type { LoanType } from "@/lib/site";
import { SELECT_EVENT } from "./EnquiryForm";
import { CONTAINER, GRADIENT, Heading, Icon } from "./ui";

type Extra = {
  title: string;
  icon: string;
  points: string[];
  note?: string;
  cta: string;
  href: string;
  /** Pre-selects this loan type in the enquiry form */
  select?: LoanType;
};

const EXTRAS: Extra[] = [
  {
    title: "Free CIBIL check & loan consultation",
    icon: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 13l3-4M8 17h8",
    points: ["Free CIBIL score check", "Free loan consultation", "Personalised loan guidance"],
    cta: "Check your CIBIL score",
    href: "#cibil",
  },
  {
    title: "Balance transfer & top-up loans",
    icon: "M4 8h14l-3-3M20 16H6l3 3",
    points: [
      "Help with moving an existing loan to another lender",
      "A chance to explore lower interest rates",
      "Additional funding through a top-up loan, where eligible",
    ],
    note: "Rates, savings and eligibility depend on the lender.",
    cta: "Ask about balance transfer",
    href: "#enquire",
    select: "Balance transfer loan",
  },
  {
    title: "Doorstep document collection",
    icon: "M3 10l9-7 9 7v10H3zM9 20v-6h6v6M12 3v4",
    points: ["Documents collected at a place that suits you", "Helpful for working professionals and busy customers"],
    note: "Ask us whether this is available in your area.",
    cta: "Request document pickup",
    href: "#enquire",
  },
];

export function AdditionalServices() {
  return (
    <section id="extras" className="bg-surface">
      <div className={`${CONTAINER} py-16 lg:py-24`}>
        <Heading lead="More ways we" accent="help">
          Support that goes beyond the application form.
        </Heading>
        <ul className="mt-10 grid gap-4 lg:grid-cols-3">
          {EXTRAS.map((x) => (
            <li key={x.title} className="flex flex-col rounded-lg border border-white/10 bg-ink p-6">
              <span className={`grid size-12 place-items-center rounded-md text-ink ${GRADIENT}`}>
                <Icon d={x.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold">{x.title}</h3>
              <ul className="mt-3 space-y-2 text-mist">
                {x.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Icon d="M5 12l4 4 10-10" className="mt-1 size-4 shrink-0 text-gold" />
                    {p}
                  </li>
                ))}
              </ul>
              {x.note && <p className="mt-3 text-sm text-mist/80">{x.note}</p>}
              <a
                href={x.href}
                onClick={() => x.select && window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: x.select }))}
                className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-gold hover:underline"
              >
                {x.cta}
                <Icon d="M4 12h16M14 6l6 6-6 6" className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
