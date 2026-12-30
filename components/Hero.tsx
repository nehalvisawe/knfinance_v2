import Image from "next/image";
import { SERVICES, site } from "@/lib/site";
import { EnquiryForm } from "./EnquiryForm";
import { CONTAINER, Icon } from "./ui";

const POINTS = [`${SERVICES.length + '+'} loan products`, "One short enquiry", "CIBIL guidance"];

export function Hero() {
  return (
    <section className="relative -mt-[88px] overflow-hidden pt-[88px]">
      {/* angled panel: shows the hero photo when one is set */}
      <div className="absolute inset-y-0 right-0 hidden w-[52%] bg-gradient-to-br from-raised to-[#3a2a14] [clip-path:polygon(25%_0,100%_0,100%_100%,0_100%)] lg:block">
        {site.heroPhoto && <Image src={site.heroPhoto} alt="" fill priority sizes="52vw" className="object-cover opacity-70" />}
      </div>
      <div className="pointer-events-none absolute -top-40 left-1/3 size-[520px] rounded-full bg-amber/15 blur-[120px]" />

      <div className={`${CONTAINER} relative grid items-center gap-10 pb-16 pt-6 lg:grid-cols-2 lg:pb-24`}>
        <div>
          <h1 className="text-5xl leading-[1.1] sm:text-6xl">
            <span className="block font-black">The right loan,</span>
            without the <span className="text-gold">runaround</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
            Tell us what you need. K&amp;N Finance helps you compare options and choose a loan that suits you.
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold">
            {POINTS.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Icon d="M5 12l4 4 10-10" className="size-4 text-gold" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="w-full max-w-md lg:justify-self-end">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
