'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Milestone } from '@/types/roadmap';

interface MilestoneModalProps {
  milestone: Milestone | null;
  onClose: () => void;
}

const STATUS_LABELS: Record<string, string> = {
  completed: 'Completed',
  'in-progress': 'In progress',
  planned: 'Planned',
};

export default function MilestoneModal({ milestone, onClose }: MilestoneModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!milestone) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = previousOverflow;
    };
  }, [milestone, onClose]);

  if (!milestone) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[99998] bg-[#0e0c0a]/80 backdrop-blur-[5px] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="milestone-modal-title"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="relative max-h-[80vh] w-full max-w-[600px] bg-[var(--color-bg2)] border-2 border-[var(--color-cyan)] rounded-[12px] p-6 md:p-8 overflow-y-auto"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close milestone details"
            className="absolute -top-3 -right-3 w-8 h-8 bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] rounded-full text-[var(--color-cyan)] flex items-center justify-center text-lg hover:bg-[var(--color-bg2)] transition-colors"
            style={{ boxShadow: '0 0 10px var(--color-cyan-glow)' }}
          >
            ×
          </button>

          <div className="flex items-center gap-2 mb-4 flex-wrap">
            <span className="px-3 py-1 rounded-full text-[0.65rem] font-mono uppercase tracking-[0.12em] bg-[var(--color-cyan)]/15 text-[var(--color-cyan)] border border-[var(--color-cyan)]/40">
              {STATUS_LABELS[milestone.status] ?? milestone.status}
            </span>
            <span className="px-3 py-1 rounded-full text-[0.65rem] font-mono uppercase tracking-[0.12em] bg-[var(--color-bg3)] text-[var(--color-text-muted)] border border-[var(--color-border-main)]">
              {milestone.category}
            </span>
          </div>

          <h2
            id="milestone-modal-title"
            className="font-brutal text-[1.8rem] md:text-[2.2rem] text-white mb-3"
          >
            {milestone.title}
          </h2>

          <p className="font-mono text-[0.75rem] text-[var(--color-text-main)]/90 mb-6">
            {milestone.date}
          </p>

          <div className="text-[0.92rem] text-[var(--color-text-main)] leading-[1.8] mb-6">
            {milestone.description.split('\n').map((paragraph, i) => (
              <p key={i} className="mb-2">
                {paragraph}
              </p>
            ))}
          </div>

          {milestone.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {milestone.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-[var(--color-cyan)]/15 text-[var(--color-cyan)] text-[0.65rem] font-mono rounded-[3px] border border-[var(--color-cyan)]/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
