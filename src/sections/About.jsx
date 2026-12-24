import Terminal from '../components/Terminal';
import Section from '../components/ui/Section';
import { about } from '../data/portfolio';

export default function About() {
  const [lead, ...rest] = about.paragraphs;
  return (
    <Section id="about" title="About me" className="bg-abyss">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-5 text-lg">
          <p className="font-display text-2xl leading-snug font-semibold text-snow">{lead}</p>
          {rest.map((text) => <p key={text}>{text}</p>)}
        </div>
        <Terminal />
      </div>
    </Section>
  );
}
