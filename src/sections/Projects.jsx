import ProjectCard, { EmptyProjectCard } from '../components/projects/ProjectCard';
import Section from '../components/ui/Section';
import { emptyProjectSlots, projects } from '../data/portfolio';

export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Select a highlight to find it in the architecture." className="bg-abyss">
      <div className="space-y-6">
        {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
      </div>
      {emptyProjectSlots > 0 && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {Array.from({ length: emptyProjectSlots }, (_, i) => <EmptyProjectCard key={i} />)}
        </div>
      )}
    </Section>
  );
}
