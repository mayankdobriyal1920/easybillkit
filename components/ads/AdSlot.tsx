"use client";

import { useEffect } from "react";
import { useLicenseStatus } from "@/hooks/useLicenseStatus";

interface Props {
  /** AdSense ad slot ID. Falls back to NEXT_PUBLIC_ADSENSE_SLOT_ID or the site default. */
  slot?: string;
  format?: "auto" | "rectangle" | "horizontal";
  className?: string;
}

export default function AdSlot({ slot, format = "auto", className }: Props) {
  const client =
    process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "ca-pub-3366036914417048";
  const resolvedSlot =
    slot ?? process.env.NEXT_PUBLIC_ADSENSE_SLOT_ID ?? "9214687527";
  const { isPro } = useLicenseStatus();
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  }, []);
  if (isPro) return null; // ad-free for Pro
  return (
    <div className={className} aria-label="Advertisement">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={resolvedSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}