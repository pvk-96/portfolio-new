'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import TimelineMilestone from './TimelineMilestone';
import MilestoneModal from './MilestoneModal';
import type { Milestone } from '@/types/roadmap';

interface RoadmapTimelineProps {
  milestones: Milestone[];
}

export default function RoadmapTimeline({ milestones }: RoadmapTimelineProps) {
  const [selected, setSelected] = useState<Milestone | null>(null);

  if (!milestones || milestones.length === 0) {
    return (
      <div className="text-center py-20 font-mono text-[var(--color-text-muted)]">
        No milestones yet. Check back soon!
      </div>
    );
  }

  return (
    <>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute left-[7px] top-0 bottom-0 w-[2px] bg-[var(--color-cyan)] opacity-50"
          style={{ boxShadow: '0 0 8px var(--color-cyan), 0 0 16px var(--color-cyan-glow), 0 0 32px rgba(0,201,167,0.3)' }}
        />

        <div className="flex flex-col gap-8 md:gap-10 relative z-10 pl-[30px]">
          {milestones.map((milestone) => (
            <TimelineMilestone
              key={milestone.id}
              milestone={milestone}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <MilestoneModal milestone={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </>
  );
}
