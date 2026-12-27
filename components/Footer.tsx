import { isDev, SERVICES, site } from "@/lib/site";
import { CONTAINER, Icon, Logo } from "./ui";

const QUICK_LINKS = [
  ["Home", "#"],
  ["Loans", "#loans"],
  ["Why choose us", "#why-us"],
  ["EMI calculator", "#emi"],
  ["About the founder", "#about"],
  ["Check your CIBIL score", "#cibil"],
  ["Enquire now", "#enquire"],
];

const HEADING = "text-sm font-bold uppercase tracking-wider text-white";
const LINK = "text-mist hover:text-gold";
const MISSING = "italic text-white/40";

/** Missing details show a labelled placeholder in development and nothing on the live site. */
function Placeholder({ children }: { children: string }) {
  return isDev ? <span className={MISSING}>{children}</span> : null;
}

export function Footer() {
  const { phone, email, address, socials, businessName } = site;

  return (
    <footer className="border-t border-white/10">
      <div className={`${CONTAINER} pb-28 pt-12`}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-2 font-bold">{businessName}</p>
            <address className="mt-4 space-y-2 text-sm not-italic">
              {(phone || isDev) && (
              <p className="flex gap-2">
                <Icon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" className="mt-0.5 size-4 shrink-0 text-gold" />
                {phone ? <a href={`tel:${phone}`} className={LINK}>{phone}</a> : <Placeholder>Business phone to be added</Placeholder>}
              </p>
              )}
              {(email || isDev) && (
              <p className="flex gap-2">
                <Icon d="M3 6h18v12H3zM3 7l9 7 9-7" className="mt-0.5 size-4 shrink-0 text-gold" />
                {email ? <a href={`mailto:${email}`} className={`${LINK} break-all`}>{email}</a> : <Placeholder>Business email to be added</Placeholder>}
              </p>
              )}
              {(address || isDev) && (
              <p className="flex gap-2">
                <Icon d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11ZM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" className="mt-0.5 size-4 shrink-0 text-gold" />
                {address ? <span className="text-mist">{address}</span> : <Placeholder>Office address to be added</Placeholder>}
              </p>
              )}
            </address>
          </div>

          <nav aria-label="Quick links">
            <h2 className={HEADING}>Quick links</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {QUICK_LINKS.map(([label, href]) => (
                <li key={label}><a href={href} className={LINK}>{label}</a></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Loan services">
            <h2 className={HEADING}>Loan services</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.title}><a href="#loans" className={LINK}>{s.title}</a></li>
              ))}
            </ul>
          </nav>

          {(socials.length > 0 || isDev) && (
          <div>
            <h2 className={HEADING}>Follow us</h2>
            {socials.length ? (
              <ul className="mt-4 space-y-2 text-sm">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={LINK}>{s.label}</a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm"><Placeholder>Social profile links to be added</Placeholder></p>
            )}
          </div>
          )}
        </div>

        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-mist">
          {businessName} helps customers find loans. Approval, interest rate, fees and terms are decided by the lender and depend on your
          eligibility and documents.
        </p>
        <p className="mt-6 border-t border-white/10 pt-6 text-sm text-mist">
          © {new Date().getFullYear()} {businessName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
