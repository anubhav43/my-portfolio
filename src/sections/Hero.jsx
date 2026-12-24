import { Fragment } from 'react';
import { ArrowDown } from 'lucide-react';
import CloudScene from '../components/hero/CloudScene';
import Button from '../components/ui/Button';
import ResumeButton from '../components/ui/ResumeButton';
import SocialLinks from '../components/ui/SocialLinks';
import { keyFacts, profile } from '../data/portfolio';

function KeyFacts() {
  return (
    <ul className="glass grid divide-y divide-line/70 rounded-2xl px-5 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-0">
      {keyFacts.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4 py-4 md:px-5 md:py-5 lg:px-7">
          <Icon size={28} strokeWidth={1.75} className="shrink-0 text-cyan" aria-hidden="true" />
          <span className="leading-snug">
            <span className="block font-display font-bold text-snow">{title}</span>
            <span className="block text-base">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-navy pt-28 pb-12 lg:pt-32 lg:pb-16">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(46rem_34rem_at_76%_42%,rgb(63_92_255/0.34),transparent_70%),radial-gradient(34rem_26rem_at_96%_12%,rgb(140_90_255/0.24),transparent_70%)]" />
      <div aria-hidden="true" className="iso-grid absolute inset-0 -z-10 [mask-image:radial-gradient(70%_80%_at_76%_45%,#000,transparent)]" />
      <div className="page">
        <div className="grid items-center gap-12 lg:min-h-[min(35rem,calc(100svh-17rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:gap-10">
          <div>
            <h1 className="text-[clamp(2.375rem,10.6vw,4rem)] leading-[1.04] font-extrabold tracking-[-0.03em] lg:text-[clamp(3rem,4.9vw,4.25rem)]">
              Hi, I&apos;m <span className="block whitespace-nowrap">Anubhav Sharma</span>
            </h1>
            <p className="mt-5 font-display text-lg font-bold text-cyan sm:text-xl">
              {profile.title.split(' | ').map((part, i, all) => (
                <Fragment key={part}><span className="whitespace-nowrap">{part}{i < all.length - 1 && ' |'}</span>{' '}</Fragment>
              ))}
            </p>
            <p className="mt-4 max-w-[58ch]">{profile.intro}</p>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <Button href="#projects" icon={ArrowDown}>Explore My Projects</Button>
              <ResumeButton />
            </div>
            <SocialLinks className="mt-5 -ml-3" />
          </div>
          <div className="mx-auto w-full max-w-xl lg:max-w-none"><CloudScene /></div>
        </div>
        <div className="mt-12 lg:mt-14"><KeyFacts /></div>
      </div>
    </section>
  );
}
