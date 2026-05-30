import { useState } from 'react';
import { NAV_ITEMS } from '../../data/nav';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useNavbarScroll } from '../../hooks/useNavbarScroll';
import GlassButton from '../ui/GlassButton';
import Icon from '../ui/Icon';

const sectionIds = NAV_ITEMS.map((item) => item.id);

const Navbar = () => {
  const active = useActiveSection(sectionIds);
  const scrolled = useNavbarScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className={`fixed top-0 z-50 w-full border-b border-white/20 shadow-[0_20px_40px_rgba(91,164,230,0.1)] backdrop-blur-[40px] transition-all duration-300 ${
        scrolled ? 'bg-white/50' : 'bg-white/30'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-[var(--spacing-container-padding-mobile)] md:px-[var(--spacing-container-padding-desktop)]">
        <a
          href="#home"
          className="text-2xl font-semibold tracking-tight text-on-surface"
        >
          PORTFOLIO
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`text-base transition-colors ${
                active === item.id
                  ? 'border-b-2 border-primary pb-1 text-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        <GlassButton
          href="#contact"
          variant="primary"
          className="hidden items-center justify-center rounded-full px-6 py-2.5 text-base text-on-primary md:flex"
        >
          Get in Touch
        </GlassButton>

        <button
          type="button"
          className="glass-button-secondary rounded-lg p-2 text-on-surface md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/20 bg-white/40 px-6 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`text-base ${
                  active === item.id ? 'text-primary font-medium' : 'text-on-surface-variant'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <GlassButton
              href="#contact"
              variant="primary"
              className="rounded-xl px-6 py-3 text-center text-base text-white"
            >
              Get in Touch
            </GlassButton>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
