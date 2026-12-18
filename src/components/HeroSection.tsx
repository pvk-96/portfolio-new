'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { Hero } from '@/types/content';
import HeroLandscape from './HeroLandscape';
 
/* Legacy terrain geometry removed; the procedural HeroLandscape owns the hero artwork. */
/*
  return <svg className="hero-terrain" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="terrainBack" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--base-ink)" stopOpacity=".58" /><stop offset="1" stopColor="var(--base-ink)" stopOpacity=".78" /></linearGradient><linearGradient id="terrainMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--base-ink)" stopOpacity=".78" /><stop offset="1" stopColor="var(--base-ink)" stopOpacity=".92" /></linearGradient><linearGradient id="terrainFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--base-ink)" /><stop offset="1" stopColor="#111210" /></linearGradient></defs>
    <g className="hero-orbits" fill="none" stroke="var(--base-vermilion)" strokeWidth="1.2"><ellipse cx="715" cy="190" rx="206" ry="63" /><ellipse cx="715" cy="190" rx="276" ry="105" /><path d="M439 190h552M715 64v252" /></g><circle className="hero-sun" cx="715" cy="190" r="110" fill="var(--base-vermilion)" />
    <path fill="url(#terrainBack)" d="M0 450c91-61 161-88 227-105 72-19 101-82 145-101 42-18 76 30 113 57 43 32 73 20 113-25 41-46 72-108 112-108 48 0 71 79 120 113 42 29 92 28 132 55 19 13 31 31 38 54v260H0Z" /><path fill="url(#terrainMid)" d="M0 492c89-49 163-61 235-80 65-17 96-55 141-95 33-30 58-46 87-29 39 22 60 78 98 81 43 4 66-60 99-82 45-29 78 12 114 49 42 43 78 40 118 45 49 6 81 24 108 54v165H0Z" /><path fill="url(#terrainFront)" d="M0 540c106-38 186-23 270-52 73-25 105-73 150-77 45-4 67 49 108 61 46 13 80-29 125-45 51-18 79 17 128 43 50 26 88 17 126 26 35 8 68 25 93 44v100H0Z" />
    <g className="hero-contours" fill="none" stroke="var(--base-paper)" strokeOpacity=".24" strokeWidth="1"><path d="M30 466c105-40 177-32 246-51 73-20 100-69 150-82 46-12 77 30 113 44 42 16 69-19 111-48 49-33 85-5 124 26 49 39 89 31 137 44" /><path d="M12 489c110-38 184-25 260-46 77-21 109-65 154-74 44-9 73 34 111 47 44 15 73-15 116-43 51-33 84-3 123 26 54 40 96 31 146 43" /><path d="M45 516c95-30 167-18 237-37 82-22 119-59 160-66 47-8 72 31 112 42 45 13 78-13 117-37 51-31 91-3 132 22 46 28 89 25 140 35" /><path d="M108 548c71-21 132-13 197-28 72-17 111-44 151-47 45-3 75 22 113 30 49 10 80-8 116-28 51-28 90-7 132 10" /></g>
  </svg>;
} */

const SCRAMBLE = '#<>/\\=+*[]{}01';

function CharacterLine({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const [display, setDisplay] = useState(text);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { const reducedReady = window.setTimeout(() => setReady(true), 0); return () => window.clearTimeout(reducedReady); }
    let tick = 0;
    const start = window.setTimeout(() => {
      const interval = window.setInterval(() => {
        tick += 1;
        setDisplay(text.split('').map((char, index) => index < tick / 2 ? char : char === ' ' ? ' ' : SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)]).join(''));
        if (tick >= text.length * 2 + 5) { window.clearInterval(interval); setDisplay(text); setReady(true); }
      }, 34);
    }, delay);
    return () => window.clearTimeout(start);
  }, [delay, text]);
  const disperse = (event: React.PointerEvent<HTMLSpanElement>) => {
    if (!ready || event.pointerType === 'touch' || !window.matchMedia('(hover: hover)').matches) return;
    const amount = 4 + Math.random() * 7; const angle = Math.random() * Math.PI * 2;
    event.currentTarget.style.setProperty('--char-x', `${Math.cos(angle) * amount}px`); event.currentTarget.style.setProperty('--char-y', `${Math.sin(angle) * amount}px`); event.currentTarget.style.setProperty('--char-r', `${(Math.random() - .5) * 12}deg`); event.currentTarget.classList.add('is-dispersed');
  };
  const reform = (event: React.PointerEvent<HTMLSpanElement>) => { event.currentTarget.classList.remove('is-dispersed'); event.currentTarget.style.removeProperty('--char-x'); event.currentTarget.style.removeProperty('--char-y'); event.currentTarget.style.removeProperty('--char-r'); };
  return <span className={`hero-name-line ${className} ${ready ? 'is-ready' : 'is-resolving'}`} aria-hidden="true">{display.split('').map((char, index) => <span className="hero-character" key={`${text}-${index}`} onPointerEnter={disperse} onPointerLeave={reform}>{char === ' ' ? '\u00a0' : char}</span>)}</span>;
}

export default function HeroSection({ data }: { data: Hero }) {
  const [first, middle, last] = data.name.split(' '); const [tagStart, tagEnd] = data.tagline.split('—');
  return <section id="hero" className="base-hero"><div className="base-hero-grid" aria-hidden="true" /><HeroLandscape className="hero-art-wrap" /><div className="base-hero-topline"><span>{data.greeting}</span><span>01 / 08</span></div><div className="base-hero-layout"><div className="base-hero-intro"><motion.p className="base-eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}>Computer Science &amp; Engineering student</motion.p><h1 className="hero-name"><CharacterLine text={`${first} ${middle}`} /><CharacterLine text={`${last}.`} className="hero-name-line-surname" delay={160} /><span className="sr-only">{data.name}</span></h1><motion.p className="base-hero-tagline" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .8, duration: .7 }}>{tagStart}— <span className="hero-marker">{tagEnd?.trim()}</span></motion.p><div className="base-hero-actions"><a className="base-primary-link" href="#projects">Explore selected work <span>↘</span></a><a className="base-resume-link" href="/api/download/resume">Download resume <span aria-hidden="true">↓</span></a></div></div></div><div className="base-hero-footer"><span>Scroll to investigate</span><span className="base-hero-line" /><span>© {new Date().getFullYear()}</span></div></section>;
}
