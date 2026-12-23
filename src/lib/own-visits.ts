/**
 * Keeps our own visits out of the numbers. Opening any page with `?count=off`
 * marks that browser, and `?count=on` clears it. Each phone, computer and
 * browser is marked once; a private window or cleared site data needs it again.
 *
 * A visit that arrives from a link on vercel.com is ours too (the dashboard,
 * a deployment), so it is left out without being marked.
 *
 * Nothing is saved for a visitor who never opens a `?count=` link.
 */

/** Hosts that report. Previews, *.vercel.app and local runs never do. */
export const LIVE_HOSTS = ["dayrlism.info", "www.dayrlism.info"];

const STORAGE_KEY = "dayrlism_count_off";

export type CountChoice = "on" | "off";

/** The choice in a `?count=` link, or null when the address holds none. */
export function countChoiceFrom(search: string): CountChoice | null {
  const value = new URLSearchParams(search).get("count");
  return value === "on" || value === "off" ? value : null;
}

/** Remembers the choice on this browser. False when it can't be stored. */
export function saveCountChoice(choice: CountChoice): boolean {
  try {
    if (choice === "off") localStorage.setItem(STORAGE_KEY, "1");
    else localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}

function isMarked(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== null;
  } catch {
    return false;
  }
}

function cameFromVercel(): boolean {
  try {
    return new URL(document.referrer).hostname === "vercel.com";
  } catch {
    return false; // no referrer
  }
}

/**
 * Whether this visit is one of ours. A choice in the address wins, so the very
 * page view that marks a browser is already left out.
 */
export function isOwnVisit(): boolean {
  if (typeof window === "undefined") return false;
  const choice = countChoiceFrom(window.location?.search ?? "");
  if (choice) return choice === "off";
  return isMarked() || cameFromVercel();
}

/** Whether this visit goes into the numbers: on the live site, and not ours. */
export function shouldCountVisit(): boolean {
  if (typeof window === "undefined") return false;
  return LIVE_HOSTS.includes(window.location?.hostname ?? "") && !isOwnVisit();
}
