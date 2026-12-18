'use client';

import { motion } from 'framer-motion';
import SectionLabel from './SectionLabel';
import type { EducationItem } from '@/types/content';
import WindMap from './WindMap';

export default function EducationSection({ data }: { data: EducationItem[] }) {
  if (!data || data.length === 0) return null;

  return (
    <section
      id="education"
      className="py-[clamp(4rem,10vh,7rem)] px-[clamp(1.5rem,6vw,6rem)] max-w-[1200px] mx-auto w-full"
    >
      <SectionLabel label="Education" title="Where I" titleEm="studied" />
      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-[1.2rem]">
        {data.map((item, index) => (
          <motion.article
            key={item.degree}
            className="wind-card bg-[var(--color-bg2)] border border-[var(--color-border-main)] rounded-[3px] p-[1.5rem] transition-colors duration-300 hover:border-[var(--color-border-h)] hover-target"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <WindMap />
            <div className="wind-card-content">
            <p className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] mb-[0.6rem]">
              {item.period || '—'}
            </p>
            <h3 className="font-brutal text-[1.25rem] leading-[1.15] text-[var(--color-text-main)] mb-[0.5rem]">
              {item.degree}
            </h3>
            <p className="text-[0.82rem] text-[var(--color-text-muted)] leading-[1.6]">
              {item.institution}
              {item.location ? `, ${item.location}` : ''}
            </p>
            {item.detail && (
              <p className="font-mono text-[0.62rem] tracking-[0.08em] uppercase text-[var(--color-text-muted)] mt-[0.8rem]">
                {item.detail}
              </p>
            )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
