import type { ContactLink } from '../../types';
import GlassButton from '../ui/GlassButton';
import Icon from '../ui/Icon';
import RevealSection from '../ui/RevealSection';

const CONTACT_LINKS: ContactLink[] = [
  { icon: 'mail', label: 'hello@example.com', href: 'mailto:hello@example.com' },
  { icon: 'link', label: 'LinkedIn Profile', href: '#' },
  { icon: 'code', label: 'Dribbble Portfolio', href: '#' },
];

const Contact = () => (
  <RevealSection id="contact" className="pb-12">
    <div className="glass-panel rounded-[2rem] p-8 md:p-16">
      <div className="relative z-10 grid grid-cols-1 gap-16 md:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-[32px] leading-10 font-semibold tracking-tight text-on-surface">
              Let&apos;s create something serene together.
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">
              Currently open for new opportunities and freelance projects. Reach
              out if you&apos;d like to collaborate.
            </p>
          </div>
          <div className="space-y-4">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group flex items-center gap-4"
              >
                <div className="glass-card flex h-10 w-10 items-center justify-center rounded-full text-primary transition-transform group-hover:scale-110">
                  <Icon name={link.icon} className="text-[20px]" />
                </div>
                <span className="text-base text-on-surface transition-colors group-hover:text-primary">
                  {link.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        <form
          className="space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-on-surface">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              className="glass-input w-full rounded-xl px-4 py-3 text-base text-on-surface placeholder:text-outline-variant"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-on-surface">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="your@email.com"
              className="glass-input w-full rounded-xl px-4 py-3 text-base text-on-surface placeholder:text-outline-variant"
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="message"
              className="text-sm font-medium text-on-surface"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              placeholder="How can we help you?"
              className="glass-input w-full resize-none rounded-xl px-4 py-3 text-base text-on-surface placeholder:text-outline-variant"
            />
          </div>
          <GlassButton
            type="submit"
            variant="primary"
            className="mt-2 w-full rounded-xl py-4 text-xl font-medium text-white"
          >
            Send Message
          </GlassButton>
        </form>
      </div>
    </div>
  </RevealSection>
);

export default Contact;
