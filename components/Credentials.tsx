import Image from "next/image";
import { isDev, site } from "@/lib/site";
import { CONTAINER, Heading, Icon } from "./ui";

const RIBBON = "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM8.5 13.5L7 21l5-3 5 3-1.5-7.5";

export function Credentials() {
  const registrations = site.registrations.filter((r) => r.value.trim());
  if (!site.credentials.length && !registrations.length) return null;

  return (
    <section id="credentials" className={`${CONTAINER} py-16 lg:py-24`}>
      <Heading lead="Credentials and" accent="registration">
        {site.businessName}&apos;s professional recognition and business details.
      </Heading>

      {registrations.length > 0 && (
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {registrations.map((r) => (
            <div key={r.label} className="rounded-lg border border-gold/40 bg-surface p-5">
              <dt className="text-sm text-mist">{r.label}</dt>
              <dd className="mt-1 text-lg font-bold">{r.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.credentials.map((c) => (
          <li key={c.title} className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-surface">
            {c.image ? (
              <div className="relative aspect-[4/3] bg-raised">
                <Image src={c.image} alt={`Certificate: ${c.title}`} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-contain" />
              </div>
            ) : (
              isDev && <p className="border-b border-dashed border-white/20 p-3 text-center text-xs text-mist">Development only: certificate image not added yet</p>
            )}
            <div className="flex gap-4 p-5">
              <Icon d={RIBBON} className="size-8 shrink-0 text-gold" />
              <div>
                <h3 className="font-bold leading-snug">{c.title}</h3>
                {(c.issuer || c.year) && <p className="mt-1 text-sm text-mist">{[c.issuer, c.year].filter(Boolean).join(", ")}</p>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
