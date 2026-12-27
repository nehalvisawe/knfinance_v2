"use client";

import { SERVICES } from "@/lib/site";
import { SELECT_EVENT } from "./EnquiryForm";
import { CONTAINER, Heading, Icon } from "./ui";

export function Services() {
  return (
    <section id="loans" className={`${CONTAINER} py-16 lg:py-24`}>
      <Heading lead="Loans we" accent="help with">Pick one to start an enquiry.</Heading>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <li key={s.title}>
            <a
              href="#enquire"
              onClick={() => window.dispatchEvent(new CustomEvent(SELECT_EVENT, { detail: s.title }))}
              className="group flex h-full flex-col rounded-lg border border-white/10 bg-surface p-6 transition hover:border-gold/70"
            >
              <Icon d={s.icon} className="size-10 text-gold" />
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-mist">{s.text}</p>
              <span className="mt-4 self-end text-mist group-hover:text-gold">
                <Icon d="M4 12h16M14 6l6 6-6 6" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
