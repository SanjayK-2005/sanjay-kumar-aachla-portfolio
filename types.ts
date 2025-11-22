export interface Project {
  title: string;
  description: string[];
  techStack: string[];
  period: string;
  link?: string;
}

export interface Education {
  degree: string;
  institution: string;
  score: string;
  year: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ResumeData {
  name: string;
  role: string;
  contact: {
    phone: string;
    email: string;
    location: string;
  };
  summary: string;
  education: Education[];
  projects: Project[];
  skills: SkillCategory[];
  socials: SocialLink[];
}