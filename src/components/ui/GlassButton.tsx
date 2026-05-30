import { type MouseEvent, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

type GlassButtonProps = {
  variant?: 'primary' | 'secondary';
  href?: string;
  className?: string;
  children: ReactNode;
  type?: 'button' | 'submit';
};

const GlassButton = ({
  variant = 'primary',
  href,
  className = '',
  children,
  type = 'button',
}: GlassButtonProps) => {
  const reduced = usePrefersReducedMotion();
  const base =
    variant === 'primary' ? 'glass-button-primary' : 'glass-button-secondary';

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (reduced) return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const diameter = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${diameter}px`;
    ripple.style.left = `${x - diameter / 2}px`;
    ripple.style.top = `${y - diameter / 2}px`;
    target.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  };

  const classes = `${base} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} onClick={handleClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={handleClick}>
      {children}
    </button>
  );
};

export default GlassButton;
