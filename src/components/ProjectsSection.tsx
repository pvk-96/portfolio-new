'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import SectionLabel from './SectionLabel';
import type { Project } from '@/types/content';
import WindMap from './WindMap';

function TechChips({ tech, limit }: { tech: string[]; limit?: number }) {
  const items = limit ? tech.slice(0, limit) : tech;
  return (
    <div className="flex flex-wrap gap-[0.35rem]">
      {items.map((tag) => (
        <span
          key={tag}
          className="font-mono text-[0.62rem] text-[var(--color-cyan)] bg-[var(--color-cyan-dim)] border border-[var(--color-border-main)] rounded-[2px] px-[8px] py-[3px]"
        >
          {tag}
        </span>
      ))}
      {limit && tech.length > limit && (
        <span className="font-mono text-[0.62rem] text-[var(--color-text-muted)] px-[4px] py-[3px]">
          +{tech.length - limit}
        </span>
      )}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 bg-[var(--color-bg)]/90 z-[5000] flex items-center justify-center p-[1.5rem] backdrop-blur-[10px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="bg-[var(--color-bg2)] border border-[var(--color-border-h)] rounded-[4px] p-[2.5rem] max-w-[560px] w-full shadow-[0_0_80px_var(--color-cyan-glow)] relative max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close project details"
          className="absolute top-[1.2rem] right-[1.2rem] bg-transparent border border-[var(--color-border-main)] text-[var(--color-text-muted)] w-[32px] h-[32px] rounded-full flex items-center justify-center transition-all duration-200 hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]"
          onClick={onClose}
        >
          ✕
        </button>

        {project.status && (
          <p className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-[var(--color-primary-green)] mb-[0.4rem]">
            {project.status}
          </p>
        )}

        <h3 id="project-modal-title" className="inline-block font-brutal text-[clamp(2.8rem,7vw,4.5rem)] leading-[0.82] tracking-[-0.01em] text-[var(--base-vermilion)] border-b-2 border-[var(--base-vermilion)] pb-[0.35rem] mb-[1.6rem]">
          {project.title}
        </h3>
        <p className="text-[0.9rem] text-[var(--color-text-muted)] leading-[1.7] mb-[1.5rem]">
          {project.description}
        </p>

        <p className="font-mono text-[0.62rem] tracking-[0.15em] uppercase text-[var(--color-text-dim)] mb-[0.6rem]">
          Tech Stack
        </p>
        <div className="mb-[1.5rem]">
          <TechChips tech={project.tech} />
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[8px] font-mono text-[0.75rem] tracking-[0.08em] uppercase text-[var(--color-cyan)] no-underline border border-[var(--color-cyan)] px-[18px] py-[8px] rounded-[2px] transition-all duration-300 hover:bg-[var(--color-cyan)] hover:text-[var(--color-bg)] hover-target"
          >
            View on GitHub →
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}

function FeaturedCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      className={`relative project-card group border border-[var(--color-border-main)] rounded-[3px] bg-[var(--color-bg2)] overflow-hidden transition-all duration-300 hover:border-[var(--color-cyan)] hover:-translate-y-[4px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover-target ${project.title === 'Horus OS' ? 'is-flagship' : ''}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.6 }}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open details for ${project.title}`}
        className="absolute inset-0 z-0 rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-cyan)]"
      />

      <div className="project-wind-layer"><WindMap /></div>
      <div className="relative z-10 pointer-events-none p-[clamp(1.6rem,3vw,2.4rem)]">
        <div className="flex items-start justify-between gap-[1rem] mb-[1rem]">
          <p className="font-mono text-[0.62rem] text-[var(--color-cyan)] tracking-[0.12em] uppercase">
            {project.status || 'Featured Project'}
          </p>
          <span className="font-mono text-[0.62rem] text-[var(--color-text-muted)] group-hover:text-[var(--color-cyan)] transition-colors">
            Details ↗
          </span>
        </div>

        <h3 className="font-brutal text-[clamp(1.8rem,3.4vw,2.6rem)] leading-[0.95] text-[var(--color-text-main)] mb-[0.7rem]">
          {project.title}
        </h3>
        <p className="text-[0.9rem] text-[var(--color-text-main)] mb-[0.9rem]">{project.oneliner}</p>
        {(project.type || project.developmentHistory || project.role) && <p className="project-facts">{[project.type, project.developmentHistory, project.role].filter(Boolean).join(' · ')}</p>}
        <p className="text-[0.86rem] text-[var(--color-text-muted)] leading-[1.7] mb-[1.5rem]">
          {project.description}
        </p>

        <div className="flex flex-wrap items-end justify-between gap-[1rem]">
          <TechChips tech={project.tech} />
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="pointer-events-auto inline-flex items-center gap-[6px] font-mono text-[0.68rem] tracking-[0.1em] uppercase text-[var(--color-cyan)] no-underline border-b border-transparent hover:border-[var(--color-cyan)] transition-colors"
            >
              {project.title === 'Horus OS' ? 'Visit Horus OS' : 'GitHub'}
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function CompactCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <motion.article
      className="relative project-card group border border-[var(--color-border-main)] rounded-[3px] bg-[var(--color-bg2)] transition-all duration-300 hover:border-[var(--color-border-h)] hover:-translate-y-[2px] hover-target"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.5 }}
    >
      <div className="project-wind-layer"><WindMap /></div>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open details for ${project.title}`}
        className="absolute inset-0 z-0 rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-cyan)]"
      />
      <div className="relative z-10 pointer-events-none flex items-start justify-between gap-[1rem] p-[1.3rem_1.5rem]">
        <div className="min-w-0">
          <h3 className="font-brutal text-[1.25rem] text-[var(--color-text-main)] mb-[0.25rem]">
            {project.title}
          </h3>
          <p className="text-[0.82rem] text-[var(--color-text-muted)] mb-[0.8rem]">{project.oneliner}</p>
          <TechChips tech={project.tech} limit={2} />
        </div>
        <span
          aria-hidden="true"
          className="font-mono text-[0.8rem] text-[var(--color-text-muted)] group-hover:text-[var(--color-cyan)] transition-colors translate-y-[2px]"
        >
          →
        </span>
      </div>
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noreferrer"
          className="relative z-10 ml-[1.5rem] mb-[1.1rem] inline-flex font-mono text-[0.6rem] tracking-[0.1em] uppercase text-[var(--color-cyan)] no-underline hover:underline"
        >
          github ↗
        </a>
      )}
    </motion.article>
  );
}

export default function ProjectsSection({ data }: { data: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  if (!data || data.length === 0) return null;

  const featured = data.filter((project) => project.featured);
  const rest = data.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      className="py-[clamp(4rem,10vh,7rem)] px-[clamp(1.5rem,6vw,6rem)] max-w-[1200px] mx-auto w-full"
    >
      <SectionLabel label="Projects" title="Things I've" titleEm="built" />

      {featured.length > 0 && (
        <>
          <p className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-[var(--base-muted)] mb-[1rem]">
            Selected work
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1.5rem] mb-[3.5rem]">
            {featured.map((project) => (
              <FeaturedCard key={project.title} project={project} onOpen={() => setSelected(project)} />
            ))}
          </div>
        </>
      )}

      {rest.length > 0 && (
        <>
          <p className="font-mono text-[0.62rem] tracking-[0.2em] uppercase text-[var(--base-muted)] mb-[1rem]">
            More projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1rem]">
            {rest.map((project) => (
              <CompactCard key={project.title} project={project} onOpen={() => setSelected(project)} />
            ))}
          </div>
        </>
      )}

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
