import { useState } from 'react';
import { ExternalLink, Eye, ImageIcon } from 'lucide-react';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import Section from '../components/ui/Section';
import { certifications } from '../data/portfolio';
import { asset } from '../lib/utils';

function CertificateImage({ cert }) {
  if (cert.image) return <img src={asset(cert.image)} alt={`${cert.title} certificate`} width="1650" height="1271" loading="lazy" decoding="async" className="h-auto w-full rounded-xl" />;
  return (
    <div className="grid aspect-[1.3] w-full place-items-center rounded-xl border border-dashed border-mist/50 text-center">
      <p className="px-4"><ImageIcon size={32} className="mx-auto mb-3 text-violet" aria-hidden="true" />Certificate image goes here</p>
    </div>
  );
}

function Certification({ cert }) {
  const [open, setOpen] = useState(false);
  const details = [
    ['Issued by', cert.issuer],
    ['Level', cert.level],
    ['Issued', cert.issued],
    ['Valid until', cert.expires],
    ['Validation number', cert.validationNumber],
  ].filter(([, value]) => value);

  return (
    <article className="panel grid items-center gap-8 p-5 min-[720px]:grid-cols-2 md:p-8 lg:gap-14">
      <div className="min-[720px]:order-last"><CertificateImage cert={cert} /></div>
      <div>
        <h3 className="text-2xl leading-tight font-extrabold tracking-tight md:text-[1.75rem]">{cert.title} ({cert.code})</h3>
        <dl className="mt-6 divide-y divide-line/70 border-y border-line/70">
          {details.map(([label, value]) => (
            <div key={label} className="grid gap-x-4 py-3 lg:grid-cols-[10rem_minmax(0,1fr)]">
              <dt>{label}</dt>
              <dd className="font-medium text-snow [overflow-wrap:anywhere] select-text">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-7 grid gap-3 lg:flex lg:flex-wrap">
          <Button icon={Eye} onClick={() => setOpen(true)}>View certificate</Button>
          {cert.verifyUrl && <Button variant="secondary" icon={ExternalLink} href={cert.verifyUrl}>Verify at AWS</Button>}
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={cert.title}><CertificateImage cert={cert} /></Modal>
    </article>
  );
}

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications" className="bg-navy">
      <div className="space-y-6">{certifications.map((cert) => <Certification key={cert.code} cert={cert} />)}</div>
    </Section>
  );
}
