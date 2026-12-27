import Image from "next/image";
import { isDev, site } from "@/lib/site";
import { CONTAINER, Heading } from "./ui";

/** Hidden on the live site until real reviews are added. In development it shows labelled empty slots. */
export function Reviews() {
  if (!site.reviews.length && !isDev) return null;

  return (
    <section id="reviews" className={`${CONTAINER} py-16 lg:py-24`}>
      <Heading lead="Customer" accent="reviews" />
      <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {site.reviews.length
          ? site.reviews.map((r) => (
              <li key={r.name + r.text}>
                <figure className="flex h-full flex-col rounded-lg border border-white/10 bg-surface p-6">
                  <blockquote className="flex-1 leading-relaxed">&ldquo;{r.text}&rdquo;</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    {r.photo && (
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-raised">
                        <Image src={r.photo} alt={`Photo of ${r.name}`} fill sizes="48px" className="object-cover" />
                      </span>
                    )}
                    <span>
                      <strong className="block">{r.name}</strong>
                      <span className="text-sm text-mist">{r.loan}</span>
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))
          : [1, 2, 3].map((n) => (
              <li key={n} className="rounded-lg border border-dashed border-white/20 p-6 text-mist">
                Empty review slot (development only)
              </li>
            ))}
      </ul>
    </section>
  );
}
