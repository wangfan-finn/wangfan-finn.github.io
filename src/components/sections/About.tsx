import Icon from '../ui/Icon';
import RevealSection from '../ui/RevealSection';

const FOCUS_AREAS = [
  {
    icon: 'palette',
    iconBg: 'bg-[#5BA4E6]/10',
    iconColor: 'text-primary',
    title: 'Visual Identity',
    description:
      'Crafting cohesive visual languages that communicate brand values through color, typography, and space.',
    speed: '0.05',
    offset: '',
  },
  {
    icon: 'psychology',
    iconBg: 'bg-[#8FD6C9]/20',
    iconColor: 'text-[#256f65]',
    title: 'UX Strategy',
    description:
      'Mapping complex journeys into simple, intuitive pathways that guide users effortlessly.',
    speed: '0.1',
    offset: 'sm:translate-y-8',
  },
  {
    icon: 'animation',
    iconBg: 'bg-[#F8D98A]/20',
    iconColor: 'text-[#725c1a]',
    title: 'Motion Design',
    description:
      'Bringing interfaces to life with subtle, purposeful animations that provide feedback and delight.',
    speed: '0.08',
    offset: 'sm:col-span-2 sm:w-[calc(50%-12px)]',
  },
] as const;

const About = () => (
  <RevealSection id="about">
    <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12">
      <div className="space-y-6 md:col-span-5">
        <h2 className="text-[32px] leading-10 font-semibold tracking-tight text-on-surface">
          About Me
        </h2>
        <div className="h-1 w-12 rounded-full bg-primary" />
        <p className="text-base leading-relaxed text-on-surface-variant">
          I believe that great design is invisible—it feels natural, effortless,
          and calm. My approach blends meticulous user research with high-end
          aesthetic precision.
        </p>
        <p className="text-base leading-relaxed text-on-surface-variant">
          With over 6 years of experience shaping digital products, I focus on
          creating interfaces that respect the user&apos;s time and cognitive load,
          drawing inspiration from natural environments and physical materials.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-7">
        {FOCUS_AREAS.map((area) => (
          <div
            key={area.title}
            className={`glass-card parallax-element flex flex-col gap-4 rounded-2xl p-8 ${area.offset}`}
            data-speed={area.speed}
          >
            <div
              className={`mb-2 flex h-12 w-12 items-center justify-center rounded-full ${area.iconBg} ${area.iconColor}`}
            >
              <Icon name={area.icon} />
            </div>
            <h3 className="text-xl font-medium text-on-surface">{area.title}</h3>
            <p className="text-sm leading-5 text-on-surface-variant">
              {area.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  </RevealSection>
);

export default About;
