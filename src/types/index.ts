export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  meshGradient: string;
  links: ProjectLink[];
}

export interface ContactLink {
  icon: string;
  label: string;
  href: string;
}
