'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import type { Hero } from '@/types/content';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

export default function HeroSection({ data }: { data: Hero }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nameParts = data.name.split(' ');
  const lastName = nameParts.pop();
  const restName = nameParts.join(' ');

  let tagStart = data.tagline;
  let tagEnd = '';
  const dashIdx = data.tagline.indexOf('—');
  if (dashIdx > -1) {
    tagStart = data.tagline.slice(0, dashIdx + 1);
    tagEnd = data.tagline.slice(dashIdx + 2);
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-[clamp(1.5rem,7vw,7rem)] overflow-hidden bg-transparent pt-16"
    >
      <HeroScene />

      <div className="relative z-10 max-w-[1000px] w-full mt-[-5vh]">
        <motion.p
          className="font-mono text-[clamp(0.62rem,1.2vw,0.78rem)] tracking-[0.18em] uppercase text-[var(--color-primary-green)] mb-[1.2rem] inline-block relative origin-left"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {data.greeting}
          <span
            className="absolute inset-0 text-[var(--color-cyan)] mix-blend-screen pointer-events-none"
            style={{ animation: 'glitchBurst 3.5s steps(1) 0.8s infinite', clipPath: 'inset(0 100% 0 0)' }}
            aria-hidden="true"
          >
            {data.greeting}
          </span>
        </motion.p>

        {data.location && (
          <motion.p
            className="font-mono text-[0.7rem] tracking-[0.14em] uppercase text-[var(--color-text-muted)] mb-[1.6rem] flex items-center gap-[8px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {data.location}
          </motion.p>
        )}

        <motion.h1 className="font-brutal text-[clamp(4rem,13vw,11rem)] leading-[0.92] tracking-[0.01em] text-[var(--color-text-main)] uppercase mb-[1.8rem]">
          <motion.span
            initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="block"
          >
            {restName} <span className="text-[var(--color-cyan)]">{lastName}</span>
          </motion.span>
        </motion.h1>

        <motion.p
          className="font-script italic text-[clamp(1.3rem,3.5vw,2.2rem)] font-light text-[var(--color-text-muted)] mb-[2.4rem]"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {tagStart} <span className="text-[var(--color-text-main)]">{tagEnd}</span>
        </motion.p>

        <div className="flex flex-wrap items-center gap-[1rem]">
          <motion.a
            href="#projects"
            className="inline-flex items-center gap-[10px] px-[28px] py-[13px] border border-[var(--color-cyan)] text-[var(--color-cyan)] font-mono text-[0.75rem] tracking-[0.12em] uppercase no-underline rounded-[2px] transition-all duration-300 relative overflow-hidden group hover:text-[var(--color-bg)] hover-target"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.3 }}
          >
            <span className="absolute inset-0 bg-[var(--color-cyan)] scale-x-0 origin-left transition-transform duration-350 z-[-1] group-hover:scale-x-100" />
            View My Work
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>

          <motion.a
            href="/api/download/resume"
            className="inline-flex items-center gap-[10px] px-[28px] py-[13px] bg-[var(--color-cyan)] text-[var(--color-bg)] font-mono text-[0.75rem] tracking-[0.12em] uppercase no-underline rounded-[2px] transition-all duration-300 relative overflow-hidden hover:brightness-110 hover:shadow-[0_0_28px_var(--color-cyan-glow)] hover-target"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.5 }}
          >
            Resume
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
          </motion.a>

          {data.resumeUpdated && (
            <motion.span
              className="font-mono text-[0.62rem] tracking-[0.1em] uppercase text-[var(--color-text-muted)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.7 }}
            >
              PDF · Updated {data.resumeUpdated}
            </motion.span>
          )}
        </div>
      </div>

      <motion.div
        className={`absolute bottom-[2.5rem] right-[clamp(1.5rem,7vw,7rem)] flex flex-col items-end gap-[8px] transition-opacity duration-500 ${
          scrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        aria-hidden="true"
      >
        <span className="font-mono text-[0.58rem] tracking-[0.18em] uppercase text-[var(--color-text-muted)]">
          Scroll
        </span>
        <svg width="12" height="18" viewBox="0 0 12 18" fill="none" stroke="var(--color-cyan)" strokeWidth="1.4">
          <path d="M6 1v15M2 12l4 4 4-4" />
        </svg>
      </motion.div>
    </section>
  );
}
