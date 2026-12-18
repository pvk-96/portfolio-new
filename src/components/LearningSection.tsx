'use client';

import { motion } from 'framer-motion';
import type { LearningExperience } from '@/types/content';

export default function LearningSection({ data }: { data: LearningExperience[] }) {
  if (!data?.length) return null;
  return <section id="learning" className="editorial-learning-section"><div className="editorial-section-heading"><p className="base-eyebrow">03 / PRACTICE</p><h2>Places where<br /><em>I kept learning.</em></h2><p>Workshops, boot camps and courses that turned curiosity into hands-on practice.</p></div><div className="editorial-learning-grid">{data.map((item, index) => <motion.article className={`editorial-learning-entry learning-entry-${index + 1}`} key={`${item.title}-${item.provider}`} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: .45, delay: index * .08 }}><div className="editorial-learning-meta"><span>0{index + 1}</span><span>{item.category}</span>{item.year && <time>{item.year}</time>}</div><div><p>{item.provider}</p><h3>{item.title}</h3>{item.achievement && <small>{item.achievement}</small>}{item.courseCount && <strong className="editorial-learning-count">{item.courseCount} courses completed</strong>}{item.description && <small>{item.description}</small>}</div>{item.status && <span className="editorial-learning-status">{item.status}</span>}{item.link && <a href={item.link} aria-label={`Open ${item.title}`} target="_blank" rel="noreferrer">↗</a>}</motion.article>)}</div></section>;
}
