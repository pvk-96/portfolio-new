'use client';

import { motion } from 'framer-motion';

export default function SectionLabel({ label, title, titleEm }: { label: string; title: string; titleEm?: string }) {
  return (
    <>
      <motion.p 
        className="editorial-section-kicker font-mono text-[0.65rem] tracking-[0.25em] uppercase mb-[0.8rem] flex items-center gap-[0.8rem]"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.7, ease: [.16, 1, .3, 1] }}
      >
        {label}
      </motion.p>
      <motion.h2 
        className="editorial-section-title font-brutal text-[clamp(2.2rem,5vw,3.5rem)] mb-[3rem] leading-none"
        initial={{ opacity: 0, y: 32, scale: .98, clipPath: 'inset(0 0 100% 0)' }}
        whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title} {titleEm && <em className="font-script italic text-[1.1em]">{titleEm}</em>}
      </motion.h2>
    </>
  );
}
