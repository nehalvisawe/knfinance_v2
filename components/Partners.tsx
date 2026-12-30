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
        <Heading lead="Loan Options Across 50+ RBI-Regulated Banks & NBFCs" accent="">
          We assist you in comparing and applying across India’s leading Government Banks, Private Banks, and NBFCs.
        </Heading>
        {partners.length ? (
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((p) => (
              <li key={p.name} className="flex h-12 items-center justify-center rounded-4xl bg-gray-200 p-4">
                {p.logo ? (
                  <div className="relative size-full">
                    <Image src={p.logo} alt={p.name} fill sizes="180px" className="object-contain" />
                  </div>
                ) : (
                  <span className="text-center font-bold text-gray-900">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
          
        ) : (
          <p className="mt-10 rounded-lg border border-dashed border-white/20 p-6 text-mist">
            Development only: add verified partners and their official logos to <code>site.partners</code> in <code>lib/site.ts</code>.
          </p>
        )}
        <p className="text-gray-600 pt-4">We assist clients in comparing and applying for loans across leading RBI-regulated Banks & NBFCs. All bank names belong to their respective owners and are mentioned solely to indicate available loan options.</p>
      </div>
      
    </section>
  );
}
