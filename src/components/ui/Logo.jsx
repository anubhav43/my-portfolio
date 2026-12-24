import { profile } from '../../data/portfolio';

export default function Logo(props) {
  return (
    <a href="#home" className="inline-flex items-center gap-2.5 rounded-lg font-display text-lg font-extrabold text-snow" {...props}>
      <svg viewBox="12 10 40 44" className="h-7" aria-hidden="true">
        <path d="M32 12 50 22.5 32 33 14 22.5z" fill="#45ddf2" />
        <path d="M14 27.5 32 38l18-10.5V32L32 42.5 14 32z" fill="#4f7dff" />
        <path d="M14 37 32 47.5 50 37v4.5L32 52 14 41.5z" fill="#a98dff" />
      </svg>
      {profile.name}
    </a>
  );
}
