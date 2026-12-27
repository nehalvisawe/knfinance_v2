import { CONTAINER, Heading, Icon } from "./ui";

const REASONS = [
  { title: "Personal guidance", text: "One adviser who listens to what you need and explains your options in plain language.", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 4-6 8-6M15 18l2 2 4-4" },
  { title: "Simple loan process", text: "A short enquiry, a clear list of documents and regular updates on where you stand.", icon: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" },
  { title: "Multiple loan options", text: "From home and personal loans to business, property and car finance, all in one place.", icon: "M12 3l9 5-9 5-9-5 9-5ZM3 13l9 5 9-5" },
  { title: "Transparent communication", text: "We tell you what we know about charges and terms, and what only the lender can confirm.", icon: "M4 5h16v11H9l-5 4V5ZM8 9h8M8 12h5" },
  { title: "Dedicated customer support", text: "Questions before, during and after your application are answered by our team.", icon: "M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v5H4zM17 14h3v5h-3zM20 19c0 1.5-2 2-5 2" },
];

export function WhyChoose() {
  return (
    <section id="why-us" className={`${CONTAINER} py-16 lg:py-24`}>
      <Heading lead="Why choose" accent="K&N Finance">
        Straightforward advice and support from enquiry to disbursal.
      </Heading>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {REASONS.map((r, i) => (
          <li key={r.title} className={`rounded-lg border border-white/10 bg-surface p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
            <Icon d={r.icon} className="size-9 text-gold" />
            <h3 className="mt-4 text-xl font-bold">{r.title}</h3>
            <p className="mt-2 text-mist">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
