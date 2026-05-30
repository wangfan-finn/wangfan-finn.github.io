import { type ReactNode } from 'react';

type RevealSectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

const RevealSection = ({ id, className = '', children }: RevealSectionProps) => (
  <section id={id} className={`reveal-element scroll-mt-32 ${className}`.trim()}>
    {children}
  </section>
);

export default RevealSection;
