import { cx, tones } from '../lib/utils';

/** One category. Every skill sits on the same two-column grid, so rows line up across cards. */
export default function SkillCard({ title, tone, skills, stage }) {
  return (
    <article className="panel p-5 xl:p-6">
      <h3 className="border-b border-line/70 pb-4 text-xl font-bold">{title}</h3>
      <ul className="mt-4 grid grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] gap-x-2 gap-y-1.5 max-[350px]:grid-cols-1">
        {skills.map(({ name, icon: Icon, stages }) => {
          const match = stage && stages.includes(stage);
          return (
            <li key={name} className={cx('flex min-h-13 items-center gap-2.5 text-[0.9375rem] leading-tight xl:gap-3 xl:text-base font-medium text-snow transition-opacity duration-300', stage && !match && 'opacity-30')}>
              <span className={cx('grid size-9 shrink-0 xl:size-10 place-items-center rounded-lg transition-colors duration-300', match ? 'bg-cyan text-abyss' : cx(tones[tone].soft, tones[tone].text))}>
                <Icon size={20} aria-hidden="true" />
              </span>
              {/* A zero-width space lets names such as HTTP/HTTPS wrap after the slash. */}
              <span className="min-w-0">{name.replace('/', '/\u200b')}</span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
