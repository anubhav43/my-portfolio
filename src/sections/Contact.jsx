import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { SectionTitle } from '../components/ui/Section';
import { profile } from '../data/portfolio';
import { isPlaceholder, whatsappLink } from '../lib/utils';

/** Last part of a profile address, which is the user name. */
const username = (url) => url.replace(/\/$/, '').split('/').pop();

const links = [
  !isPlaceholder(profile.email) && { label: 'Email', icon: Mail, href: `mailto:${profile.email}`, text: profile.email },
  { label: 'LinkedIn', icon: Linkedin, href: profile.linkedin, text: username(profile.linkedin) },
  { label: 'GitHub', icon: Github, href: profile.github, text: username(profile.github) },
].filter(Boolean);

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-navy py-20 md:py-24">
      <div className="page">
        <div className="relative isolate overflow-hidden rounded-3xl bg-royal">
          <div aria-hidden="true" className="iso-grid absolute inset-0 -z-10 opacity-90 brightness-200 [mask-image:linear-gradient(100deg,transparent_30%,#000)]" />
          <div className="grid items-center gap-8 px-6 py-8 md:px-8 md:py-12 lg:px-6 xl:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
            <div>
              <SectionTitle id="contact-title">Contact</SectionTitle>
              <p className="mt-4 max-w-[46ch] text-lg text-snow md:text-xl">Hiring for a DevOps or cloud role, or have a question about one of my projects? Send me a message on WhatsApp.</p>
            </div>
            <div className="sm:justify-self-start lg:text-center">
              <Button href={whatsappLink(profile.whatsapp, profile.whatsappMessage)} variant="light" icon={MessageCircle} className="min-h-14 w-full whitespace-nowrap max-sm:px-3 sm:w-auto sm:px-7 sm:text-lg">Message me on WhatsApp</Button>
              <p className="mt-3 text-snow max-sm:text-center">{profile.whatsapp}</p>
            </div>
          </div>
          <ul className="grid divide-y divide-white/20 border-t border-white/20 bg-abyss/30 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {links.map(({ label, icon: Icon, href, text }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="flex h-full items-center gap-4 px-6 py-5 lg:gap-3 xl:gap-4 text-snow transition-colors hover:bg-abyss/40 hover:text-cyan md:px-8 lg:px-6 xl:px-10">
                  <Icon size={24} className="shrink-0" aria-hidden="true" />
                  <span className="min-w-0 leading-snug">
                    <span className="block font-bold">{label}</span>
                    <span className="block text-base lg:max-xl:text-[0.9375rem] [overflow-wrap:anywhere]">{text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
