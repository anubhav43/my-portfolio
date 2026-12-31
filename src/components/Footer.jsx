import { ArrowUp } from 'lucide-react';
import { footer, navigation } from '../data/portfolio';
import Button from './ui/Button';
import Logo from './ui/Logo';
import SocialLinks from './ui/SocialLinks';

export default function Footer() {
  return (
    <footer className="border-t border-line/60 bg-abyss pt-12 pb-8">
      <div className="page">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-8">
          <div>
            <Logo />
            <p className="mt-3 text-snow">{footer.tagline}</p>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
            {navigation.map(({ id, label }) => <li key={id}><a href={`#${id}`} className="block py-1.5 transition-colors hover:text-cyan">{label}</a></li>)}
          </ul>
          <Button href="#home" variant="secondary" icon={ArrowUp}>Back to top</Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/60 pt-5">
          <p>{footer.credit}</p>
          <SocialLinks className="-mr-3 max-sm:-ml-3" />
        </div>
      </div>
    </footer>
  );
}
