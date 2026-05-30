export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Me', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact Me', href: '#contact' },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]['id'];
