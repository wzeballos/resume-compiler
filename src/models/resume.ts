// AST Model interfaces for Resume Compiler
export interface Header {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  LinkedIn?: string;
  GitHub?: string;
  website?: string;
}

export interface Summary {
  content: string;
}

export interface Experience {
  id?: string; // optional for reference
  company: string;
  position: string;
  startDate: string; // ISO string or year-month
  endDate?: string; // ISO string or year-month, null for present
  location?: string;
  summary?: string;
  highlights?: string[];
}

export interface Education {
  id?: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  location?: string;
  gpa?: string | number;
}

export interface Skill {
  name: string;
  level?: "beginner" | "intermediate" | "advanced" | "expert";
  years?: number;
}

export interface Language {
  language: string;
  proficiency: "basic" | "intermediate" | "advanced" | "fluent" | "native";
}

export interface Project {
  name: string;
  description?: string;
  url?: string;
  startDate?: string;
  endDate?: string;
  technologies?: string[];
  highlights?: string[];
}

export interface Certification {
  name: string;
  issuingOrganization: string;
  dateObtained?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface Resume {
  header: Header;
  summary?: Summary;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  languages: Language[];
  projects: Project[];
  certifications: Certification[];
}
