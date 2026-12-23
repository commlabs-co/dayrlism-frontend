import type { SocialLink, SocialProfile } from "@/content/types";

const NETWORKS: Record<string, SocialProfile["network"]> = {
  "linkedin.com": "LinkedIn",
  "github.com": "GitHub",
  "instagram.com": "Instagram",
  "threads.com": "Threads",
  "x.com": "X",
  "facebook.com": "Facebook",
};

/**
 * The profile's social links that are public profile pages, in the order the
 * profile lists them. Anything else in the list, such as a WhatsApp number, is
 * left out, so it never reaches the page source.
 */
export function socialProfiles(links: SocialLink[]): SocialProfile[] {
  return links.flatMap(({ url }) => {
    const host = URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, "") : "";
    const network = NETWORKS[host];
    return network ? [{ network, url }] : [];
  });
}
