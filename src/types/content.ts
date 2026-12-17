export interface Hero {
  greeting: string;
  name: string;
  tagline: string;
  photoUrl: string;
  location?: string;
  resumeUpdated?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  remote?: boolean;
  bullets: string[];
}

export interface Project {
  title: string;
  oneliner: string;
  description: string;
  tech: string[];
  link?: string;
  featured?: boolean;
  status?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  detail?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Hackathon {
  name: string;
  role: string;
  venue: string;
  year: string;
}

export interface Stat {
  number: string;
  label: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period?: string;
  detail?: string;
}

export interface ContactInfo {
  copy: string;
  email: string;
  phone?: string;
  location?: string;
  github: string;
  linkedin: string;
  formspree: string;
}

export interface SiteMeta {
  siteUrl: string;
  description: string;
}

export interface SiteContent {
  meta?: SiteMeta;
  roadmapCsvUrl?: string;
  hero: Hero;
  summary?: string;
  education?: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
  certifications: Certification[];
  skills: SkillGroup[];
  about?: {
    bio: string;
    hackathons: Hackathon[];
    resumeUrl: string;
    stats: Stat[];
  };
  contact?: ContactInfo;
}
