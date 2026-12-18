'use client';

import { motion } from 'framer-motion';
import type { ExperienceItem } from '@/types/content';

function ExperienceEntry({ exp, featured = false }: { exp: ExperienceItem; featured?: boolean }) {
  return <motion.article className={`editorial-experience-entry ${featured ? 'is-featured' : ''}`} initial={{ opacity: 0, y: 32, scale: .98 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: '-12%' }} transition={{ duration: .6, ease: [.16, 1, .3, 1] }}>
    <div className="editorial-experience-meta">{exp.period && <span>{exp.period}</span>}{exp.remote && <span>Remote</span>}</div>
    <div className="editorial-experience-content"><p className="editorial-experience-kicker">{featured ? 'Featured placement' : 'Professional experience'}</p><h3>{exp.company}</h3><p className="editorial-experience-role">{exp.role}</p><ul>{exp.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
    <span className="editorial-experience-index" aria-hidden="true">{featured ? '01' : '—'}</span>
  </motion.article>;
}

export default function ExperienceSection({ data }: { data: ExperienceItem[] }) {
  if (!data?.length) return null;
  return <section id="experience" className="editorial-experience-section"><div className="editorial-section-heading"><p className="base-eyebrow">02 / EXPERIENCE</p><h2>Places where<br /><em>I learned by doing.</em></h2><p>Work across artificial intelligence, machine learning and networking — presented as the organisations and roles that shaped the practice.</p></div><div className="editorial-experience-grid">{data.map((experience, index) => <ExperienceEntry key={`${experience.company}-${experience.role}`} exp={experience} featured={index === 0} />)}</div></section>;
}
