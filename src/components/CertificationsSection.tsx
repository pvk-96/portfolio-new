'use client';

import { motion } from 'framer-motion';
import type { Certification } from '@/types/content';
import WindMap from './WindMap';

function Credential({ cert }: { cert: Certification }) {
  return <motion.li className="editorial-credential wind-card" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: .45 }}><WindMap /><div className="wind-card-content"><span className="editorial-credential-mark" aria-hidden="true">↗</span><div><h3>{cert.title}</h3><p>{cert.issuer}</p>{cert.detail && <small>{cert.detail}</small>}</div>{cert.year && <time>{cert.year}</time>}</div></motion.li>;
}

export default function CertificationsSection({ data }: { data: Certification[] }) {
  if (!data?.length) return null;
  const groups = ['Red Hat', 'AWS Academy', 'Other Credentials'] as const;
  return <section id="certifications" className="editorial-certifications-section"><div className="editorial-section-heading"><p className="base-eyebrow">04 / CREDENTIALS</p><h2>Certifications &amp;<br /><em>Professional Training</em></h2></div><div className="editorial-credentials-groups">{groups.map((group) => <div className={`editorial-credential-group ${group === 'Red Hat' ? 'is-primary' : ''}`} key={group}><h3>{group}</h3><ul>{data.filter((cert) => cert.category === group).map((cert) => <Credential key={`${cert.title}-${cert.issuer}`} cert={cert} />)}</ul></div>)}</div></section>;
}
