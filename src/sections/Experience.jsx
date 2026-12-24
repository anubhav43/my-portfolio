import { GraduationCap } from 'lucide-react';
import { SectionTitle } from '../components/ui/Section';
import { education, experience } from '../data/portfolio';
import { isPlaceholder } from '../lib/utils';

function Job({ role, company, period, type, description }) {
  return (
    <li className="group relative pb-9 pl-7 last:pb-0">
      <span aria-hidden="true" className="absolute top-4 -bottom-1.5 left-[7px] w-0.5 bg-line group-last:hidden" />
      <span aria-hidden="true" className="absolute top-1.5 left-0 size-4 rounded-full bg-cyan transition-transform group-hover:scale-125" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-bold md:text-2xl">{role}</h3>
        <p>{isPlaceholder(period) ? type : `${type}, ${period}`}</p>
      </div>
      <p className="mt-1 font-medium text-cyan">{company}</p>
      <p className="mt-2.5">{description}</p>
    </li>
  );
}

function Degree({ degree, school, college, year, grade }) {
  return (
    <article className="flex gap-5">
      <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-violet/15 text-violet max-sm:hidden"><GraduationCap size={30} strokeWidth={1.75} aria-hidden="true" /></span>
      <div>
        <h3 className="text-xl font-bold md:text-2xl">{degree}</h3>
        <p className="mt-1 font-medium text-cyan">{school}</p>
        {college && <p className="mt-2.5">{college}</p>}
        <p className="mt-1">Graduated {year}{grade && <>, <span className="font-medium text-snow">{grade}</span></>}</p>
      </div>
    </article>
  );
}

/** Two matching columns: experience on the left, education on the right. */
export default function Experience() {
  return (
    <div className="bg-abyss py-20 md:py-24">
      <div className="page grid gap-x-10 gap-y-16 lg:grid-cols-2">
        <section id="experience" aria-labelledby="experience-title" className="flex scroll-mt-24 flex-col">
          <SectionTitle id="experience-title">Experience</SectionTitle>
          <ol className="panel mt-10 grow p-5 md:p-8">{experience.map((job) => <Job key={job.role + job.company} {...job} />)}</ol>
        </section>
        <section id="education" aria-labelledby="education-title" className="flex scroll-mt-24 flex-col">
          <SectionTitle id="education-title">Education</SectionTitle>
          <div className="panel mt-10 grow space-y-8 p-5 md:p-8">{education.map((item) => <Degree key={item.degree} {...item} />)}</div>
        </section>
      </div>
    </div>
  );
}
