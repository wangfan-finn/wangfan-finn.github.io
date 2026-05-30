import { useEffect } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

export function useParallax() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const elements = document.querySelectorAll<HTMLElement>('[data-speed]');

    const onScroll = () => {
      const scrollY = window.scrollY;
      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-speed') ?? '0.05');
        const yPos = -(scrollY * speed);
        el.style.transform = `translateY(${yPos}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);
}
