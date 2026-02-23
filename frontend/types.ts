
export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  profileImage: string;
}

export interface AboutInfo {
  summary: string;
  career_objective: string;
}

export interface Skills {
  backend: string[];
  frontend: string[];
  database: string[];
  cloud_and_devops: string[];
  tools_and_platforms: string[];
  concepts: string[];
}

export interface Education {
  degree: string;
  institution: string;
  duration: string;
  location: string;
}

export interface Certification {
  title: string;
  issuer: string;
  location: string;
}

export interface Project {
  name: string;
  url: string;
  type: string;
  description: string;
  tech_stack: string[];
  highlights: string[];
  image: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  portfolio: string;
}

export interface PortfolioData {
  personal_info: PersonalInfo;
  about: AboutInfo;
  skills: Skills;
  education: Education[];
  certifications: Certification[];
  projects: Project[];
  social_links: SocialLinks;
}

