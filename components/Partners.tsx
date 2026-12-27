import Image from "next/image";
import { isDev, site } from "@/lib/site";
import { CONTAINER, Heading } from "./ui";

/** Hidden on the live site until the client confirms verified partners. In development it shows a labelled empty state. */
export function Partners() {
  const { partners } = site;
  if (!partners.length && !isDev) return null;

  return (
    <section id="partners" className="bg-surface">
      <div className={`${CONTAINER} py-16 lg:py-24`}>
        <Heading lead="Banks and institutions" accent="we work with">
          Lenders we have a verified business relationship with.
        </Heading>
        {partners.length ? (
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li key={p.name} className="flex h-24 items-center justify-center rounded-lg bg-white p-4">
                {p.logo ? (
                  <div className="relative size-full">
                    <Image src={p.logo} alt={p.name} fill sizes="180px" className="object-contain" />
                  </div>
                ) : (
                  <span className="text-center font-bold text-ink">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 rounded-lg border border-dashed border-white/20 p-6 text-mist">
            Development only: add verified partners and their official logos to <code>site.partners</code> in <code>lib/site.ts</code>.
          </p>
        )}
      </div>
    </section>
  );
}
