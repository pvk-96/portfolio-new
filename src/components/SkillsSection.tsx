'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import SectionLabel from './SectionLabel';
import type { SkillGroup } from '@/types/content';
import WindMap from './WindMap';

function SkillTag({ item }: { item: string }) {
  const [text, setText] = useState(item);
  const [compiled, setCompiled] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  const handleEnter = () => {
    if (prefersReducedMotion) return;
    setText('compiling...');
    timeoutRef.current = setTimeout(() => {
      setText(item);
      setCompiled(true);
    }, 400);
  };

  const handleLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setCompiled(false);
    setText(item);
  };

  return (
    <span
      className={`font-mono text-[0.72rem] border rounded-[2px] px-[12px] py-[5px] transition-all duration-200 hover-target select-none ${
        compiled
          ? 'text-[var(--color-cyan)] bg-[var(--color-cyan-dim)] border-[var(--color-border-h)]'
          : 'text-[var(--color-text-muted)] bg-[var(--color-bg3)] border-[var(--color-border-main)] hover:text-[var(--color-cyan)] hover:bg-[var(--color-cyan-dim)] hover:border-[var(--color-border-h)]'
      }`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {text}
    </span>
  );
}

function SkillCategory({ skill }: { skill: SkillGroup }) {
  return (
    <motion.div
      className="wind-card bg-[var(--color-bg2)] border border-[var(--color-border-main)] rounded-[3px] p-[1.6rem] transition-all duration-300 hover:border-[var(--color-border-h)] hover:shadow-[0_0_28px_var(--color-cyan-dim)]"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.5 }}
    >
      <WindMap />
      <div className="wind-card-content"><p className="font-mono text-[0.68rem] tracking-[0.15em] uppercase text-[var(--color-cyan)] mb-[1.1rem]">
        {skill.category}
      </p>
      <div className="flex flex-wrap gap-[0.5rem]">
        {skill.items.map((item) => (
          <SkillTag key={item} item={item} />
        ))}
      </div></div>
    </motion.div>
  );
}

export default function SkillsSection({ data }: { data: SkillGroup[] }) {
  if (!data || data.length === 0) return null;

  return (
    <section
      id="skills"
      className="py-[clamp(4rem,10vh,7rem)] px-[clamp(1.5rem,6vw,6rem)] max-w-[1200px] mx-auto w-full"
    >
      <SectionLabel label="Skills" title="My" titleEm="toolkit" />
      <div className="grid grid-cols-1 md:grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-[1.2rem]">
        {data.map((skill) => (
          <SkillCategory key={skill.category} skill={skill} />
        ))}
      </div>
    </section>
  );
}
