export type Domain = 'banking' | 'insurance' | 'media' | 'industrial' | 'maritime';

export interface Metric {
  value: string;
  label: string;
  note: string;
}

export interface Role {
  company: string;
  place: string;
  role: string;
  date: string;
  domain: Domain;
  current?: boolean;
  summary: string;
  bullets: string[];
  tech: string[];
}

export interface CaseStudy {
  ns: string;
  name: string;
  metric: string;
  metricLabel: string;
  text: string;
  tags: string[];
}

export interface SkillGroup {
  ns: string;
  items: string[];
}

export interface Certification {
  name: string;
  by: string;
  featured?: boolean;
}

export interface Degree {
  degree: string;
  school: string;
  date: string;
  note: string;
}

export interface Profile {
  name: string;
  title: string;
  headline: string;
  location: string;
  email: string;
  linkedin: string;
  calendly: string;
  cv: string;
  cvPdf: string;
  cvFileName: string;
  languages: string;
  residence: string;
}
