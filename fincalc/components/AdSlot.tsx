"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type AdSlotProps = {
  /** AdSense ad-unit slot id (data-ad-slot). Leave empty to show a placeholder. */
  slot?: string;
  /** AdSense format: "auto", "rectangle", "horizontal", etc. */
  format?: string;
  label?: string;
  /** Reserve height (px) so the ad never shifts layout — protects CLS. */
  minHeight?: number;
  className?: string;
};

/**
 * One component for every ad position.
 * - When NEXT_PUBLIC_ADSENSE_CLIENT *and* a `slot` are set, it renders a real
 *   AdSense unit and pushes it once on mount.
 * - Otherwise it renders a clearly-marked placeholder of identical size, so
 *   your spacing in development matches production exactly.
 */
export default function AdSlot({
  slot,
  format = "auto",
  label = "Advertisement",
  minHeight = 280,
  className = "",
}: AdSlotProps) {
  const pubId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const pushed = useRef(false);

  useEffect(() => {
    if (pubId && slot && !pushed.current) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      } catch {
        /* AdSense not ready yet — safe to ignore */
      }
    }
  }, [pubId, slot]);

  const live = Boolean(pubId && slot);

  return (
    <aside className={`ad-slot ${className}`} aria-label={label}>
      {live ? (
        <ins
          className="adsbygoogle"
          style={{ display: "block", width: "100%", minHeight }}
          data-ad-client={pubId}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      ) : (
        <div
          className="flex w-full items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white text-[11px] font-medium uppercase tracking-widest text-slate-400"
          style={{ minHeight }}
        >
          Ad space &middot; {label}
        </div>
      )}
    </aside>
  );
}
