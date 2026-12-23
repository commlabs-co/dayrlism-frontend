import type { Metadata } from "next";
import { Bricolage_Grotesque, Space_Mono } from "next/font/google";
import { getProfile, toResumeProfile } from "@/lib/content";
import { shareMetadata } from "@/lib/share";
import ResumeView from "./ResumeView";
import "./resume.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const description = `Résumé of ${profile.fullName}, ${profile.title}. Web and mobile products with NestJS and React. ${profile.focus}.`;
  return {
    alternates: { canonical: "/resume" },
    title: "Résumé",
    description,
    ...shareMetadata({ path: "/resume", title: `Résumé · ${profile.name}`, description }),
  };
}

export default async function ResumePage() {
  const profile = await getProfile();
  return (
    <ResumeView
      fontClass={`${bricolage.variable} ${spaceMono.variable}`}
      profile={toResumeProfile(profile)}
    />
  );
}
