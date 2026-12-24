import { useEffect, useRef, useState } from 'react';
import { certifications, education, experience, profile, projects, skillGroups } from '../data/portfolio';
import { isPlaceholder, whatsappLink } from '../lib/utils';

/** Each command returns the lines to print. They all read from the content file. */
const commands = {
  whoami: () => [profile.name, profile.location],
  skills: () => skillGroups.map((group) => `${group.title}: ${group.skills.map((skill) => skill.name).join(', ')}`),
  projects: () => projects.flatMap((project) => [project.title, project.github]),
  certs: () => certifications.map((cert) => `${cert.title} (${cert.code})`),
  experience: () => experience.map((job) => `${job.role}, ${job.company}`),
  education: () => education.map((item) => `${item.degree}, ${item.school}, ${item.year}`),
  contact: () => [whatsappLink(profile.whatsapp), profile.linkedin, profile.github, !isPlaceholder(profile.email) && profile.email].filter(Boolean),
};
const help = () => [`Commands: ${Object.keys(commands).join(', ')}, clear`];

const run = (input) => {
  const name = input.trim().toLowerCase();
  if (name === 'help') return help();
  if (Object.hasOwn(commands, name)) return commands[name]();
  return [`${name}: command not found. Type help to see the list.`];
};

/** Commands already run when the page opens, and the ones offered as buttons. */
const opening = ['whoami', 'certs', 'education'];
const suggestions = ['skills', 'projects', 'experience', 'contact'];

export default function Terminal() {
  const [history, setHistory] = useState(() => opening.map((input, id) => ({ id, input, output: run(input) })));
  const [value, setValue] = useState('');
  const log = useRef(null);
  const input = useRef(null);

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [history]);

  const submit = (text) => {
    if (!text.trim()) return;
    if (text.trim().toLowerCase() === 'clear') setHistory([]);
    else setHistory((past) => [...past, { id: (past.at(-1)?.id ?? 0) + 1, input: text, output: run(text) }]);
    setValue('');
  };

  return (
    <div className="panel flex flex-col overflow-hidden">
      <p className="border-b border-line/70 px-5 py-3 text-sm font-medium text-mist">anubhav@portfolio: ~</p>
      <div className="flex flex-1 flex-col bg-abyss font-mono text-[0.9375rem] leading-relaxed" onClick={() => !window.getSelection()?.toString() && input.current.focus({ preventScroll: true })}>
        <div ref={log} role="log" tabIndex={0} aria-label="Terminal output" className="h-72 grow overflow-y-auto px-5 pt-4">
          {history.map((entry) => (
            <div key={entry.id} className="mb-3">
              <p className="text-snow"><span className="text-cyan">$ </span>{entry.input}</p>
              {entry.output.map((line) => (
                <p key={line} className="[overflow-wrap:anywhere]">
                  {line.startsWith('http') ? <a href={line} target="_blank" rel="noreferrer" className="text-violet underline underline-offset-4 hover:text-snow">{line}</a> : line}
                </p>
              ))}
            </div>
          ))}
        </div>
        <form onSubmit={(event) => { event.preventDefault(); submit(value); }} className="flex items-center gap-2 px-5 py-2">
          <span className="text-cyan" aria-hidden="true">$</span>
          <input ref={input} id="terminal-command" name="terminal-command" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Type help" aria-label="Terminal command" autoComplete="off" autoCapitalize="none" spellCheck="false" className="min-h-11 w-full bg-transparent text-base text-snow outline-none placeholder:text-mist/70" />
        </form>
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-line/70 p-3 sm:grid-cols-4">
        {suggestions.map((name) => (
          <button key={name} type="button" onClick={() => submit(name)} className="min-h-11 rounded-md bg-navy px-2 font-mono text-[0.9375rem] text-snow transition lg:max-xl:text-[0.8125rem]-colors hover:bg-raised hover:text-cyan">{name}</button>
        ))}
      </div>
    </div>
  );
}
