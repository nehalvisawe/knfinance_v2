import { isDev, site } from "@/lib/site";
import { Icon } from "./ui";

/** Chat bubble with a phone handset */
const WHATSAPP_ICON = "M20 12a8 8 0 0 1-11.9 7L4 20l1.1-4A8 8 0 1 1 20 12ZM9 9c0 3 3 6 6 6l1.2-1.2-2-1-.8.8c-1-.4-1.9-1.3-2.3-2.3l.8-.8-1-2L9 9Z";

const POSITION = "fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-50";

/** wa.me needs the country code. A plain 10-digit Indian mobile number gets 91 added. */
function whatsappNumber(raw: string) {
  const digits = raw.replace(/\D/g, "");
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  return /^\d{11,15}$/.test(digits) ? digits : "";
}

export function WhatsAppButton() {
  // The number comes from NEXT_PUBLIC_WHATSAPP, which is read when the app starts or builds.
  const number = whatsappNumber(site.whatsapp);

  if (!number) {
    // Live site: show nothing. Development: say why the button is missing.
    return isDev ? (
      <p className={`${POSITION} max-w-56 rounded-lg border border-dashed border-white/30 bg-surface p-3 text-xs text-mist`}>
        Development only: set a valid <code>NEXT_PUBLIC_WHATSAPP</code> in <code>.env.local</code> and restart <code>npm run dev</code>.
      </p>
    ) : null;
  }

  const href = `https://wa.me/${number}?text=${encodeURIComponent(site.whatsappMessage)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${site.businessName} on WhatsApp (opens in a new tab)`}
      className={`${POSITION} flex size-12 items-center justify-center gap-2 rounded-full bg-[#25d366] font-bold text-ink shadow-lg shadow-black/40 transition hover:brightness-110 sm:w-auto sm:px-5`}
    >
      <Icon d={WHATSAPP_ICON} className="size-6" />
      <span className="sr-only sm:not-sr-only">WhatsApp</span>
    </a>
  );
}
