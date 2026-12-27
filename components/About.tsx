import Image from "next/image";
import { site } from "@/lib/site";
import { CONTAINER, Heading } from "./ui";

function FounderText() {
  const { name, role, bio } = site.founder;
  return (
    <>
      <Heading lead="Meet the" accent="founder" />
      <p className="mt-5 max-w-lg leading-relaxed text-mist">{bio}</p>
      <p className="mt-6 text-xl font-bold">{name}</p>
      <p className="text-sm text-mist">{role}</p>
    </>
  );
}

export function About() {
  const { name, photo, facts } = site.founder;

  // No real photo yet: show the facts instead of an empty picture frame
  if (!photo) {
    return (
      <section id="about" className="bg-surface">
        <div className={`${CONTAINER} grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-24`}>
          <div>
            <FounderText />
          </div>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {facts.map((f) => (
              <div key={f.value} className="rounded-lg border border-gold/40 bg-ink p-6">
                <dt className="text-2xl font-black text-gold">{f.value}</dt>
                <dd className="mt-1 text-mist">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="relative bg-surface">
      <div className="relative h-80 bg-raised lg:absolute lg:inset-y-0 lg:left-0 lg:h-auto lg:w-[46%] lg:[clip-path:polygon(0_0,80%_0,100%_100%,0_100%)]">
        <Image src={photo} alt={name} fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
      </div>
      <div className={`${CONTAINER} relative flex justify-end py-16 lg:py-28`}>
        <div className="lg:w-1/2">
          <FounderText />
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {facts.map((f) => (
              <div key={f.value}>
                <dt className="font-black text-gold">{f.value}</dt>
                <dd className="text-sm text-mist">{f.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
