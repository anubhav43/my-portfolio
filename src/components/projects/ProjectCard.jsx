import { useState } from 'react';
import { Check, ExternalLink, Github, ImageIcon } from 'lucide-react';
import { asset, cx } from '../../lib/utils';
import Button from '../ui/Button';
import ArchitectureDiagram from './ArchitectureDiagram';

function ProjectPicture({ project, active }) {
  if (project.image) return <img src={asset(project.image)} alt={`Architecture of ${project.title}`} loading="lazy" decoding="async" className="w-full rounded-xl" />;
  if (project.architecture) return <ArchitectureDiagram columns={project.architecture} active={active} />;
  return (
    <div className="grid aspect-[16/7] place-items-center rounded-xl border-2 border-dashed border-line">
      <p className="flex items-center gap-2.5"><ImageIcon size={22} aria-hidden="true" />Architecture image</p>
    </div>
  );
}

export default function ProjectCard({ project }) {
  const [active, setActive] = useState(null);
  const { title, description, technologies, highlights, github, liveDemo } = project;

  return (
    <article className="panel overflow-hidden">
      <div className="iso-grid border-b border-line/70 bg-abyss/80 p-5 md:p-8 lg:py-10"><ProjectPicture project={project} active={active} /></div>
      <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-2 lg:gap-14">
        <div className="flex flex-col items-start">
          <h3 className="text-2xl leading-tight font-extrabold tracking-tight md:text-[1.75rem]">{title}</h3>
          <p className="mt-3">{description}</p>
          <ul aria-label="Technologies used" className="mt-5 mb-7 flex flex-wrap gap-2">
            {technologies.map((name) => <li key={name} className="rounded-md bg-raised px-3 py-1 text-[0.9375rem] font-medium text-snow">{name}</li>)}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            {github && <Button href={github} icon={Github}>GitHub repository</Button>}
            {liveDemo && <Button href={liveDemo} variant="secondary" icon={ExternalLink}>Live demo</Button>}
          </div>
        </div>
        <ul className="divide-y divide-line/70 border-y border-line/70" onMouseLeave={() => setActive(null)}>
          {highlights.map(({ text, node }) => (
            <li key={text}>
              <button
                type="button" aria-pressed={active === node}
                onMouseEnter={() => setActive(node)} onFocus={() => setActive(node)} onBlur={() => setActive(null)} onClick={() => setActive(node)}
                className={cx('flex w-full gap-3.5 py-3 text-left transition-colors', active === node ? 'text-cyan' : 'text-snow')}
              >
                <Check size={21} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />{text}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/** Empty slot for a project that has not been added yet. */
export function EmptyProjectCard() {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border-2 border-dashed border-line p-5 md:p-7">
      <ProjectPicture project={{}} />
      <div>
        <h3 className="text-xl font-bold">Next project</h3>
        <p className="mt-1.5">Space for the title, description, technologies and links.</p>
      </div>
    </article>
  );
}
