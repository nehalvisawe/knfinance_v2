"use client";

import { SELECT_EVENT } from "./EnquiryForm";
import { BUTTON, CONTAINER, Heading, Icon } from "./ui";

const STEPS = [
  "Request a CIBIL review using the enquiry form.",
  "We go through your report with you.",
  "You see which loans are worth applying for.",
];

export function CibilCheck() {
  return (
    <section id="cibil" className={`${CONTAINER} grid gap-10 py-16 lg:grid-cols-2 lg:py-24`}>
      <div>
        <Heading lead="Check your" accent="CIBIL score">
          Lenders look at your credit score when they decide on a loan. Know yours before you apply.
        </Heading>
        <a
          href="#enquire"
          onClick={() => window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: "CIBIL score check" }))}
          className={`${BUTTON} mt-8`}
        >
          Request a CIBIL review
        </a>
        <p className="mt-4 text-sm text-mist">
          You can also get your report from{" "}
          <a href="https://www.cibil.com" target="_blank" rel="noopener noreferrer" className="text-gold underline">the official CIBIL website</a>.
        </p>
      </div>
      <ol className="space-y-4">
        {STEPS.map((step) => (
          <li key={step} className="flex items-center gap-4 rounded-lg bg-surface p-5">
            <Icon d="M5 12l4 4 10-10" className="size-5 shrink-0 text-gold" />
            {step}
          </li>
        ))}
      </ol>
    </section>
  );
}
