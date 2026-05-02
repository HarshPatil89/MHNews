type AdSlotProps = {
  /** Accessible label for the ad region */
  label?: string;
  className?: string;
  /** Minimum height helps reduce layout shift once ads load */
  minHeight?: number;
};

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Responsive ad placeholder. Replace slot ID after AdSense creates ad units.
 * Set NEXT_PUBLIC_ADSENSE_SLOT_HOME etc. or pass slot via props when you wire real units.
 */
export function AdSlot({
  label = "Advertisement",
  className = "",
  minHeight = 280,
}: AdSlotProps) {
  return (
    <aside
      className={`template-card mx-auto w-full max-w-4xl border-dashed bg-[var(--surface-muted)] px-4 py-8 text-center ${className}`}
      style={{ minHeight }}
      aria-label={label}
    >
      {client ? (
        <div className="adsbygoogle text-[var(--ink-muted)] text-sm">
          <p className="font-medium text-[var(--ink)]">Ad space</p>
          <p className="mt-1 text-xs">
            AdSense client is configured. Replace this block with your official
            ad unit snippet from the AdSense console.
          </p>
        </div>
      ) : (
        <>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-faint)]">
            {label}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--ink-muted)]">
            Reserved display area (common template placement). Add{" "}
            <code className="rounded-md border border-[var(--border)] bg-white px-1.5 py-0.5 text-xs">
              NEXT_PUBLIC_ADSENSE_CLIENT
            </code>{" "}
            in{" "}
            <code className="rounded-md border border-[var(--border)] bg-white px-1.5 py-0.5 text-xs">
              .env.local
            </code>{" "}
            after approval.
          </p>
        </>
      )}
    </aside>
  );
}
