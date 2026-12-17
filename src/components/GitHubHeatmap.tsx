'use client';

import { useEffect, useState } from 'react';

type ContributionDay = {
  date: string;
  contributionCount: number;
};

type Week = {
  contributionDays: ContributionDay[];
};

type HeatmapProps = {
  username: string;
};

const COLORS = {
  0: 'rgba(0, 201, 167, 0.05)',
  1: 'rgba(0, 201, 167, 0.2)',
  2: 'rgba(0, 201, 167, 0.4)',
  3: 'rgba(0, 201, 167, 0.7)',
  4: 'rgba(0, 201, 167, 1)',
};

function getColor(count: number): string {
  if (count === 0) return COLORS[0];
  if (count <= 2) return COLORS[1];
  if (count <= 5) return COLORS[2];
  if (count <= 10) return COLORS[3];
  return COLORS[4];
}

function Tooltip({ day, x, y }: { day: ContributionDay | null; x: number; y: number }) {
  if (!day) return null;
  return (
    <div
      className="fixed z-[10000] bg-[#1a1a2e] border border-[var(--color-border-h)] rounded-[4px] px-[10px] py-[6px] text-[0.7rem] text-[var(--color-text-main)] pointer-events-none"
      style={{ left: x + 10, top: y - 30 }}
    >
      <span className="font-mono">{day.date}: </span>
      <span className="text-[var(--color-cyan)]">{day.contributionCount} contributions</span>
    </div>
  );
}

export default function GitHubHeatmap({ username }: HeatmapProps) {
  const [weeks, setWeeks] = useState<Week[]>([]);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const [tooltip, setTooltip] = useState<{ day: ContributionDay | null; x: number; y: number }>({
    day: null,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const res = await fetch('/api/github/heatmap', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username }),
        });

        if (!res.ok) throw new Error('GitHub API failed');

        const data = await res.json();
        const weeksData: Week[] =
          data.data?.user?.contributionsCollection?.contributionCalendar?.weeks || [];

        if (cancelled) return;
        if (weeksData.length === 0) throw new Error('No contribution data');

        setWeeks(weeksData);
        setState('ready');
      } catch {
        if (!cancelled) setState('error');
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (state === 'loading') {
    return (
      <div className="font-mono text-[0.7rem] text-[var(--color-text-muted)]" role="status">
        Loading contribution graph...
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div className="font-mono text-[0.7rem] text-[var(--color-text-muted)] leading-relaxed">
        Contribution graph is unavailable right now.{' '}
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--color-cyan)] no-underline hover:underline hover-target"
        >
          View activity on GitHub ↗
        </a>
      </div>
    );
  }

  const total = weeks.reduce(
    (sum, week) => sum + week.contributionDays.reduce((daySum, day) => daySum + day.contributionCount, 0),
    0
  );
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div
      className="overflow-x-auto"
      role="img"
      aria-label={`GitHub contribution graph for ${username}: ${total} contributions in the last year`}
    >
      <div className="flex gap-[2px]">
        <div className="flex flex-col gap-[2px] mr-[4px]" aria-hidden="true">
          {dayLabels.map((day, i) => (
            <div
              key={day}
              className="h-[12px] w-[30px] text-[0.55rem] text-[var(--color-text-muted)] flex items-center"
            >
              {(i % 2 === 1 || i === 0) && day}
            </div>
          ))}
        </div>

        <div className="flex gap-[2px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[2px]">
              {week.contributionDays.map((day) => (
                <div
                  key={day.date}
                  aria-hidden="true"
                  className="w-[12px] h-[12px] rounded-[2px] cursor-pointer transition-opacity hover:opacity-80"
                  style={{ backgroundColor: getColor(day.contributionCount) }}
                  onMouseEnter={(event) => {
                    setTooltip({ day, x: event.clientX, y: event.clientY });
                  }}
                  onMouseLeave={() => setTooltip({ day: null, x: 0, y: 0 })}
                  title={`${day.date}: ${day.contributionCount} contributions`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <Tooltip day={tooltip.day} x={tooltip.x} y={tooltip.y} />
    </div>
  );
}
