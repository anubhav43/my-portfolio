import { useState } from 'react';
import SkillCard from '../components/SkillCard';
import WorkflowFilter from '../components/WorkflowFilter';
import Section from '../components/ui/Section';
import { skillGroups } from '../data/portfolio';

export default function Skills() {
  const [stage, setStage] = useState(null);
  return (
    <Section id="skills" title="Technical skills" className="bg-navy">
      <WorkflowFilter selected={stage} onSelect={setStage} />
      <div className="grid gap-5 min-[720px]:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => <SkillCard key={group.title} {...group} stage={stage} />)}
      </div>
    </Section>
  );
}
