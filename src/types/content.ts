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
  period?: string;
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
  type?: string;
  developmentHistory?: string;
  role?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year?: string;
  detail?: string;
  category?: 'Red Hat' | 'AWS Academy' | 'Other Credentials';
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

export interface LearningExperience {
  title: string;
  provider: string;
  category: 'Boot camp' | 'Workshop' | 'Course' | 'Training' | 'Community' | 'AI / Artificial Intelligence Training';
  year?: string;
  duration?: string;
  description?: string;
  link?: string;
  achievement?: string;
  status?: 'Completed';
  courseCount?: number;
}

export interface OrganizedEvent {
  name: string;
  role: string;
  venue: string;
  dates: string;
  format: string;
  status: 'Completed' | 'Upcoming';
  link?: string;
  image?: string;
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
  hero: Hero;
  summary?: string;
  education?: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
  certifications: Certification[];
  learningExperiences: LearningExperience[];
  events: OrganizedEvent[];
  skills: SkillGroup[];
  about?: {
    bio: string;
    resumeUrl: string;
    stats: Stat[];
  };
  contact?: ContactInfo;
}
