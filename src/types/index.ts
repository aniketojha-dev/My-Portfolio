export type ProjectTag = 'SDE' | 'AI/ML';

export interface Project {
  title: string;
  slug: string;
  kind: string;
  tags: ProjectTag[];
  featured?: boolean;
  /** Steps of the data flow, shown on the project page. */
  flow: string[];
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo?: string;
  demoNote?: string;
  /** 16:9 screenshot of the running app, shown on the project card. */
  screenshot?: { src: string; alt: string };
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
  certificate?: string;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  image?: string;
}

export interface Resume {
  id: 'general' | 'sde' | 'aiml';
  title: string;
  detail: string;
  /** Path to the PDF. Leave out until the file exists. */
  file?: string;
}
