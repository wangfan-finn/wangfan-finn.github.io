import { PROJECTS } from '../../data/projects';
import ProjectCard from '../ui/ProjectCard';
import RevealSection from '../ui/RevealSection';

const PARALLAX_SPEEDS = ['0.04', '0.06', '0.05', '0.07'];

const Projects = () => (
  <RevealSection id="projects" className="space-y-12">
    <div className="space-y-4 text-center">
      <h2 className="text-[32px] leading-10 font-semibold tracking-tight text-on-surface">
        Selected Projects
      </h2>
      <div className="mx-auto h-1 w-12 rounded-full bg-primary" />
    </div>
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      {PROJECTS.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          speed={PARALLAX_SPEEDS[index] ?? '0.05'}
        />
      ))}
    </div>
  </RevealSection>
);

export default Projects;
