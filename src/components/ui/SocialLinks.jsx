import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { cx, isPlaceholder } from '../../lib/utils';

export default function SocialLinks({ className }) {
  const links = [
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    !isPlaceholder(profile.email) && { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
  ].filter(Boolean);

  return (
    <ul className={cx('flex gap-2', className)}>
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="grid size-12 place-items-center rounded-lg text-snow transition-colors hover:bg-raised hover:text-cyan"
          >
            <Icon size={23} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
