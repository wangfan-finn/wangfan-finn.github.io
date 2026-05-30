import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import GlassButton from '../ui/GlassButton';
import Icon from '../ui/Icon';
import RevealSection from '../ui/RevealSection';

const Hero = () => {
  const glassRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = glassRef.current;
    if (!el || reduced) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty('--mouse-x', `${x}%`);
      el.style.setProperty('--mouse-y', `${y}%`);
    };

    const onLeave = () => {
      el.style.setProperty('--mouse-x', '50%');
      el.style.setProperty('--mouse-y', '50%');
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced]);

  return (
    <RevealSection
      id="home"
      className="relative flex min-h-[819px] flex-col items-center justify-center gap-12 md:flex-row"
    >
      <div className="z-10 flex flex-1 flex-col items-center text-center md:items-start md:text-left">
        <span className="mb-4 text-xs font-bold tracking-widest text-primary uppercase opacity-80">
          Product Designer & Visual Storyteller
        </span>
        <h1 className="mb-6 max-w-2xl text-5xl leading-tight font-semibold tracking-tight text-on-surface">
          Designing Calm in a Digital World
        </h1>
        <p className="mb-10 max-w-lg text-base leading-relaxed text-on-surface-variant">
          Crafting serene, intuitive digital experiences that breathe life into
          interfaces and simplify the complex.
        </p>
        <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
          <GlassButton
            href="#projects"
            variant="primary"
            className="flex items-center justify-center gap-2 rounded-xl px-8 py-4 text-xl font-medium text-white"
          >
            View Projects
            <Icon name="arrow_forward" className="text-[20px]" />
          </GlassButton>
          <GlassButton
            href="#about"
            variant="secondary"
            className="flex items-center justify-center rounded-xl px-8 py-4 text-xl font-medium text-on-surface"
          >
            About Me
          </GlassButton>
        </div>
      </div>

      <div className="parallax-element relative flex flex-1 justify-center">
        <div
          ref={glassRef}
          id="hero-glass"
          className="glass-panel liquid-light-ray relative z-10 flex h-64 w-64 items-center justify-center overflow-hidden rounded-full md:h-96 md:w-96"
        >
          <span className="pointer-events-none relative z-10 text-[72px] font-bold tracking-tighter text-primary/80">
            JS
          </span>
        </div>
        <div className="absolute top-1/2 left-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8FD6C9]/30 blur-3xl" />
        <div className="absolute top-0 right-0 -z-10 h-32 w-32 rounded-full bg-[#5BA4E6]/30 blur-2xl" />
      </div>
    </RevealSection>
  );
};

export default Hero;
