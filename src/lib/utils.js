/** Joins class names, skipping empty ones. */
export const cx = (...names) => names.filter(Boolean).join(' ');

/** True for values such as '[Add dates]' that still need real content. */
export const isPlaceholder = (value) => !value || /^\[.*\]$/.test(value);

/** Path of a file in the public folder, correct at any base URL. */
export const asset = (path) =>
  /^https?:/.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/** Colour classes for each tone. Written in full so Tailwind can find them. */
export const tones = {
  cyan: { text: 'text-cyan', bg: 'bg-cyan', border: 'border-cyan', soft: 'bg-cyan/15' },
  blue: { text: 'text-[#8fb0ff]', bg: 'bg-blue', border: 'border-blue', soft: 'bg-blue/20' },
  violet: { text: 'text-violet', bg: 'bg-violet', border: 'border-violet', soft: 'bg-violet/15' },
};

/** Link that opens a WhatsApp chat with a number, with an optional message filled in. */
export const whatsappLink = (number, message = '') =>
  `https://wa.me/${number.replace(/\D/g, '')}${message && `?text=${encodeURIComponent(message)}`}`;
