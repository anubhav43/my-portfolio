import { cx } from '../../lib/utils';

export function SectionTitle({ id, children }) {
  return <h2 id={id} className="text-[2rem] leading-[1.1] font-extrabold tracking-tight md:text-[2.75rem]">{children}</h2>;
}

/** Full-width band with a heading, an optional line of introduction, and content on the page column. */
export default function Section({ id, title, intro, className, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cx('py-20 md:py-24', className)}>
      <div className="page">
        <SectionTitle id={`${id}-title`}>{title}</SectionTitle>
        {intro && <p className="mt-3 max-w-[62ch] text-lg">{intro}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
