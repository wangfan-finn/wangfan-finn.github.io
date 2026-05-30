import type { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'aura-wellness',
    title: 'Aura Wellness',
    description:
      'A mindful meditation app designed with soft glassmorphism and calming color transitions to reduce anxiety.',
    tags: ['Figma', 'Protopie'],
    meshGradient: 'linear-gradient(135deg, #8FD6C9 0%, #5BA4E6 100%)',
    links: [{ label: 'Live', href: '#', external: true }],
  },
  {
    id: 'lumine-os',
    title: 'Lumine OS',
    description:
      'A conceptual operating system interface exploring deep layered translucency and light-based hierarchy.',
    tags: ['React', 'Tailwind'],
    meshGradient: 'linear-gradient(135deg, #a8f0e3 0%, #cfe5ff 100%)',
    links: [
      { label: 'Live', href: '#', external: true },
      { label: 'GitHub', href: '#', external: false },
    ],
  },
  {
    id: 'tide-banking',
    title: 'Tide Banking',
    description:
      'Redesigning personal finance to feel less stressful through clear typography and spacious, breathable layouts.',
    tags: ['UX Research', 'Figma'],
    meshGradient: 'linear-gradient(135deg, #e2efff 0%, #a8f0e3 100%)',
    links: [{ label: 'Case Study', href: '#', external: true }],
  },
  {
    id: 'breeze-dashboard',
    title: 'Breeze Dashboard',
    description:
      'A B2B analytics platform that translates dense data into soft, understandable visual widgets.',
    tags: ['Vue.js', 'D3.js'],
    meshGradient: 'linear-gradient(135deg, #bddeff 0%, #8dd4c7 100%)',
    links: [
      { label: 'Live', href: '#', external: true },
      { label: 'GitHub', href: '#', external: false },
    ],
  },
];
