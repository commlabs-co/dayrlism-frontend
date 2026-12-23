// Typed shape of the single source of truth for Dayrl Lee's profile.
// Consumed by both the portfolio (`src/helpers/consts.ts`) and the résumé
// page (`src/pages/resume.tsx`) so career data is defined exactly once.

export interface ContactInfo {
  email: string;
  emailsAlt?: string[];
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  telegram?: string;
}

export interface SkillBar {
  name: string;
  /** 0–100; maps to the theme's `.pNN` circular-progress classes. */
  level: number;
}

export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  country?: string;
  achievements?: string[];
}

export interface EducationItem {
  degree: string;
  institute: string;
  period: string;
  details?: string;
}

export interface CertificateItem {
  name: string;
  detail?: string;
  period?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface ProjectItem {
  name: string;
  url?: string;
  period?: string;
}

/** Referees are listed by name and role only. This repository and the pages
 *  built from it are public, so their contact details must not be added here. */
export interface ReferenceItem {
  name: string;
  role: string;
}

export interface SocialLink {
  /** Full Font Awesome class, e.g. "fa fa-linkedin". */
  icon: string;
  url: string;
}

/** A social link the site shows: a public profile on a network it has an icon for. */
export interface SocialProfile {
  network: "LinkedIn" | "GitHub" | "Instagram" | "Threads" | "X" | "Facebook";
  url: string;
}

export interface CryptoAddress {
  icon: string;
  label: string;
  address: string;
}

export interface StatItem {
  value: string;
  label1: string;
  label2: string;
}

export interface Profile {
  name: string;
  fullName: string;
  title: string;
  headline: string;
  /** What you're working on now — shown under the headline. Empty hides it. */
  focus: string;
  summary: string;
  metaDescription: string;
  /** First professional year, used to derive years of experience. */
  careerStartYear: number;
  nationality: string;
  availability: string;
  languagesSpoken: string;
  contact: ContactInfo;
  skillBars: SkillBar[];
  techSkills: string[];
  skills: string[];
  experience: ExperienceItem[];
  volunteer: ExperienceItem[];
  education: EducationItem[];
  certificates: CertificateItem[];
  languages: LanguageItem[];
  interests: string[];
  projects: ProjectItem[];
  references: ReferenceItem[];
  social: SocialLink[];
  crypto: CryptoAddress[];
  stats: StatItem[];
}

/** Fields the landing page renders. Client components receive their props in the
 *  page source, so each view is handed only what it displays. */
export type LandingProfile = Pick<
  Profile,
  | "name"
  | "fullName"
  | "careerStartYear"
  | "experience"
  | "education"
  | "certificates"
  | "languages"
> & {
  contact: Pick<ContactInfo, "email" | "phone" | "linkedin">;
  social: SocialProfile[];
  projectCount: number;
};

/** Fields the résumé page renders. */
export type ResumeProfile = Pick<
  Profile,
  | "name"
  | "fullName"
  | "headline"
  | "focus"
  | "summary"
  | "careerStartYear"
  | "techSkills"
  | "skills"
  | "experience"
  | "volunteer"
  | "education"
  | "certificates"
  | "languages"
  | "interests"
  | "projects"
  | "references"
> & {
  contact: Pick<ContactInfo, "email" | "phone" | "linkedin" | "website">;
};
