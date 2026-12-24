import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navigation } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { cx } from '../lib/utils';
import Logo from './ui/Logo';

const sectionIds = navigation.map((item) => item.id);

/** Full-width bar. It turns to frosted glass once the page has scrolled under it. */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        open && 'border-line bg-deck',
        !open && scrolled && 'border-line/60 bg-navy/90 backdrop-blur-lg',
        !open && !scrolled && 'border-transparent',
      )}
    >
      <nav aria-label="Main" className="page">
        <div className="flex h-[4.5rem] items-center justify-between">
          <Logo onClick={() => setOpen(false)} />
          <ul className="-mr-4 hidden lg:flex">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={cx('relative block px-4 py-3 text-base font-medium transition-colors hover:text-snow', active === id ? 'text-snow' : 'text-mist')}>
                  {label}
                  {active === id && <motion.span layoutId="nav-marker" className="absolute inset-x-4 bottom-1.5 h-0.5 rounded bg-cyan" />}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="-mr-2.5 grid size-11 place-items-center rounded-lg text-snow hover:bg-raised lg:hidden">
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
        {open && (
          <motion.ul id="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="pb-3 lg:hidden">
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-t border-line/60">
                <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3.5 font-medium text-snow">{label}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </nav>
    </header>
  );
}
