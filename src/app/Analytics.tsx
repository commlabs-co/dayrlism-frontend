"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { shouldCountVisit } from "@/lib/own-visits";

/**
 * Google Analytics for the public site. The measurement ID is committed, so
 * without this check previews and local runs would report into the live
 * numbers. Our own visits and the /keystatic editor stay out too. Only the
 * browser can tell, so it waits for the first effect.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const pathname = usePathname();
  const [counted, setCounted] = useState(false);
  useEffect(() => setCounted(shouldCountVisit()), []);

  if (!counted || pathname?.startsWith("/keystatic")) return null;
  return <GoogleAnalytics gaId={gaId} />;
}
