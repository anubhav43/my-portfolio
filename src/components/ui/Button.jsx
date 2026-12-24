import { cx } from '../../lib/utils';

const styles = {
  primary: 'bg-cyan text-abyss hover:bg-snow',
  secondary: 'glass text-snow hover:border-cyan hover:text-cyan',
  light: 'bg-snow text-royal hover:bg-cyan hover:text-abyss',
};

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({ href, variant = 'primary', icon: Icon, className, children, ...props }) {
  const classes = cx(
    'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 font-semibold transition duration-200 active:translate-y-px disabled:opacity-60',
    styles[variant],
    className,
  );
  const content = (
    <>
      {Icon && <Icon size={19} aria-hidden="true" />}
      {children}
    </>
  );
  if (!href) return <button type="button" className={classes} {...props}>{content}</button>;

  const external = /^https?:/.test(href) && { target: '_blank', rel: 'noreferrer' };
  return <a href={href} className={classes} {...external} {...props}>{content}</a>;
}
