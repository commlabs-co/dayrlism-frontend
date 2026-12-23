import type { Metadata } from "next";

/** Link-preview tags for a static page. A route that sets `openGraph` replaces
 *  the root layout's object wholesale, and one that doesn't inherits the
 *  homepage's URL — so each page declares its own in full. The image is the
 *  site-wide card from app/opengraph-image.tsx. */
export function shareMetadata({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630 }];
  return {
    openGraph: { url: path, siteName: "Dayrlism", type: "website", title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
