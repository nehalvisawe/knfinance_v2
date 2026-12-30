export const GRADIENT = "bg-gradient-to-r from-gold to-amber";
/** Dark text on the gradient keeps contrast high. */
export const BUTTON = `inline-flex h-12 items-center justify-center rounded-md px-6 font-bold text-ink transition hover:brightness-110 ${GRADIENT}`;
export const CONTAINER = "mx-auto w-full max-w-6xl px-6";

export function Icon({ d, className = "size-6" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function Heading({ lead, accent, children }: { lead: string; accent: string; children?: React.ReactNode }) {
  return (
    <>
      <h2 className="text-3xl font-bold sm:text-4xl">
        {lead} <span className="text-gold">{accent}</span>
      </h2>
      {children && <p className="mt-3 max-w-md leading-relaxed text-mist">{children}</p>}
    </>
  );
}

export function Logo() {
  return (
    <span className="text-2xl tracking-tight">
      <span className={`bg-clip-text font-black text-transparent ${GRADIENT}`}>K&amp;N</span>
      <span className="ml-1.5 font-light">Finance Servcies</span>
    </span>
  );
}
