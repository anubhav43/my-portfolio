import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { asset } from '../../lib/utils';
import Button from './Button';

/** Downloads the resume, or says it is not there yet when no file is set. */
export default function ResumeButton() {
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => setNotice(false), 5000);
    return () => clearTimeout(timer);
  }, [notice]);

  if (profile.resume) {
    return <Button variant="secondary" icon={Download} href={asset(profile.resume)} download>Download Resume</Button>;
  }
  return (
    <span className="relative inline-flex">
      <Button variant="secondary" icon={Download} onClick={() => setNotice(true)}>Download Resume</Button>
      <span role="status" className="absolute top-full left-0 z-10 mt-2 w-64">
        <AnimatePresence>
          {notice && (
            <motion.span
              initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="block rounded-lg bg-snow px-4 py-3 text-sm leading-snug text-navy"
            >
              The resume isn&apos;t uploaded yet. LinkedIn has my background in the meantime.
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </span>
  );
}
