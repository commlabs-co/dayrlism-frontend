import { sendGAEvent } from "@next/third-parties/google";
import { shouldCountVisit } from "@/lib/own-visits";

/**
 * GA4 events, client-only. Google Analytics loads under the same conditions
 * (src/app/Analytics.tsx), so an event is never queued without it.
 */

/**
 * An enquiry reached Notion. Carries nothing about the sender. Mark it as a key
 * event in GA4. Same name as on corplabs.co, so the two reports read alike.
 */
export function trackContactSubmit(): void {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || !shouldCountVisit()) return;
  sendGAEvent("event", "contact_submit", {});
}
