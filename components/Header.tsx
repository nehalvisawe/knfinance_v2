import { site } from "@/lib/site";
import { CONTAINER, Logo } from "./ui";

const LINKS = [["Loans", "#loans"], ["EMI", "#emi"], ["About", "#about"], ["CIBIL", "#cibil"]];

export function Header() {
  return (
    <header className={`${CONTAINER} relative z-10 flex items-center justify-between py-6`}>
      <a href="#" aria-label="K&N Finance home"><Logo /></a>
      <nav className="flex items-center gap-6 text-sm font-bold">
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} className="hidden text-mist hover:text-white sm:inline">{label}</a>
        ))}
        {site.phone ? (
          <a href={`tel:${site.phone}`} className="rounded-md border border-gold/60 px-4 py-2">Call us</a>
        ) : (
          <a href="#enquire" className="rounded-md border border-gold/60 px-4 py-2">Enquire</a>
        )}
      </nav>
    </header>
  );
}
