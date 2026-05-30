import type { Project } from '../../types';
import Chip from './Chip';
import Icon from './Icon';

type ProjectCardProps = {
  project: Project;
  speed?: string;
};

const ProjectCard = ({ project, speed = '0.05' }: ProjectCardProps) => (
  <article
    className="glass-card parallax-element group flex flex-col overflow-hidden rounded-2xl"
    data-speed={speed}
  >
    <div
      className="relative h-64 overflow-hidden"
      style={{ background: project.meshGradient }}
    >
      <div className="absolute inset-0 flex items-center justify-center bg-white/10 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
        <Icon
          name="open_in_new"
          className="scale-50 text-4xl text-white transition-transform duration-300 group-hover:scale-100"
        />
      </div>
    </div>
    <div className="z-10 flex flex-1 flex-col gap-4 bg-white/20 p-8">
      <h3 className="text-xl font-medium text-on-surface">{project.title}</h3>
      <p className="flex-1 text-sm leading-5 text-on-surface-variant">
        {project.description}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}
      </div>
      <div className="mt-4 flex gap-4 border-t border-white/30 pt-4">
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className={
              link.external
                ? 'group/link flex items-center gap-1 text-sm text-primary transition-colors hover:text-[#4A93D6]'
                : 'flex items-center gap-1 text-sm text-on-surface-variant transition-colors hover:text-on-surface'
            }
          >
            {link.label}
            {link.external && (
              <Icon
                name="arrow_outward"
                className="text-[16px] transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            )}
          </a>
        ))}
      </div>
    </div>
  </article>
);

export default ProjectCard;
