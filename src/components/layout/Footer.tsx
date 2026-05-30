import { NAV_ITEMS } from '../../data/nav';

const Footer = () => (
  <footer className="w-full border-t border-white/20 bg-white/30 py-12 backdrop-blur-[12px]">
    <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 px-[var(--spacing-container-padding-mobile)] md:flex-row md:px-[var(--spacing-container-padding-desktop)]">
      <span className="text-xl font-bold text-on-surface">PORTFOLIO</span>
      <div className="flex flex-wrap justify-center gap-6">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            className="rounded px-2 text-sm text-on-surface-variant transition-opacity hover:text-primary hover:opacity-80 focus:ring-2 focus:ring-primary/50"
          >
            {item.label}
          </a>
        ))}
      </div>
      <span className="text-sm text-on-surface-variant">
        © {new Date().getFullYear()} Portfolio. All rights reserved.
      </span>
    </div>
  </footer>
);

export default Footer;
