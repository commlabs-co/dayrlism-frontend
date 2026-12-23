import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Sora } from "next/font/google";
import { getProfile } from "@/lib/content";
import { Analytics } from "./Analytics";
import { OwnVisitNotice } from "./OwnVisitNotice";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return {
    metadataBase: new URL("https://dayrlism.info"),
    // Child routes each declare their own canonical; Next would otherwise
    // have them inherit this one and point every page at the homepage.
    alternates: { canonical: "/" },
    title: {
      default: `${profile.name} — ${profile.title}`,
      template: `%s · ${profile.name}`,
    },
    description: profile.metaDescription,
    openGraph: {
      title: `${profile.name} — ${profile.title}`,
      description: profile.metaDescription,
      url: "https://dayrlism.info",
      siteName: "Dayrlism",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.name} — ${profile.title}`,
      description: profile.metaDescription,
    },
    // favicon.ico (16/32/48) first for browsers and crawlers that only probe
    // /favicon.ico; the PNG is the sharper choice for those that read `type`.
    icons: {
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
        { url: "/favicon.png", type: "image/png", sizes: "64x64" },
      ],
      apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
    },
  };
}

// Set the theme before paint to avoid a flash. Defaults to dark.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.toggle('dark', t? t==='dark' : true);}catch(e){document.documentElement.classList.add('dark');}})();`;

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans">
        {children}
        <OwnVisitNotice />
        {gaId ? <Analytics gaId={gaId} /> : null}
      </body>
    </html>
  );
}
