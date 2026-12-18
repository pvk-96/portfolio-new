'use client';

import { useEffect, useId, useRef } from 'react';
import styles from './HeroLandscape.module.css';

const W = 1000; const H = 640; const X0 = -50; const X1 = W + 50; const STEP = 10;
type Peak = readonly [number, number, number];
interface Spec { base: number; peaks: readonly Peak[]; noise: number; seed: number; contours: readonly (readonly [number, number])[]; }
const SPECS: readonly Spec[] = [
  { base: 440, peaks: [[300, 60, 170], [690, 105, 100], [900, 85, 130]], noise: 9, seed: 1.3, contours: [[.15, 18], [.35, 42]] },
  { base: 485, peaks: [[180, 70, 140], [520, 95, 120], [800, 115, 110]], noise: 10, seed: 4.1, contours: [[.12, 16], [.3, 38], [.5, 66]] },
  { base: 540, peaks: [[80, 45, 120], [430, 70, 130], [700, 80, 150], [960, 60, 100]], noise: 8, seed: 2.2, contours: [[.1, 14], [.28, 34], [.48, 60]] },
  { base: 595, peaks: [[250, 35, 160], [600, 48, 140], [930, 55, 120]], noise: 6, seed: 5.6, contours: [[.12, 14], [.32, 34]] },
];
const f = (n: number) => n.toFixed(1);
function ridgeY(s: Spec, x: number) { let y = s.base; for (const [px, h, w] of s.peaks) { const d = (x - px) / w; y -= h * Math.exp(-d * d); } return y - s.noise * (.55 * Math.sin(x * .011 + s.seed) + .3 * Math.sin(x * .027 + s.seed * 2.1) + .15 * Math.sin(x * .061 + s.seed * 3.7)); }
function smooth(pts: readonly (readonly [number, number])[]) { let d = `M${f(pts[0][0])},${f(pts[0][1])}`; for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2; const my = (pts[i][1] + pts[i + 1][1]) / 2; d += `Q${f(pts[i][0])},${f(pts[i][1])} ${f(mx)},${f(my)}`; } const last = pts[pts.length - 1]; return d + `L${f(last[0])},${f(last[1])}`; }
const LAYERS = SPECS.map((s) => { const ridge: [number, number][] = []; for (let x = X0; x <= X1; x += STEP) ridge.push([x, ridgeY(s, x)]); return { fill: `${smooth(ridge)}L${X1},${H + 80}L${X0},${H + 80}Z`, contours: s.contours.map(([k, gap]) => smooth(ridge.map(([x, y]) => [x, y * (1 - k) + s.base * k + gap] as [number, number])) )}; });
const SUN = { cx: 720, cy: 272, r: 118 }; const OUTER = { rx: 300, ry: 104 }; const INNER = { rx: 216, ry: 86 }; const DEPTH = [.35, .6, .9, 1.3];

export default function HeroLandscape({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, ''); const rootRef = useRef<HTMLDivElement>(null); const sunRef = useRef<SVGGElement>(null); const satRef = useRef<SVGCircleElement>(null); const layerRefs = useRef<(SVGGElement | null)[]>([]);
  useEffect(() => {
    const root = rootRef.current; if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = { x: 0, y: 0 }; const cur = { x: 0, y: 0 }; let raf = 0; let inView = true;
    const tick = (now: number) => { const t = now / 1000; cur.x += (target.x - cur.x) * .05; cur.y += (target.y - cur.y) * .05; const sy = Math.min(window.scrollY, window.innerHeight); layerRefs.current.forEach((g, i) => { if (!g) return; const d = DEPTH[i]; g.style.transform = `translate(${(-cur.x * 12 * d + Math.sin(t * .13 + i * 1.7) * 3 * d).toFixed(2)}px, ${(-cur.y * 4 * d + sy * (.04 + .035 * i) + Math.cos(t * .11 + i) * 1.5 * d).toFixed(2)}px)`; }); if (sunRef.current) sunRef.current.style.transform = `translate(${(cur.x * 7).toFixed(2)}px, ${(Math.sin(t * .45) * 4 + sy * .02 - cur.y * 3).toFixed(2)}px)`; if (satRef.current) { const a = -.6 + t * .2; satRef.current.setAttribute('cx', (SUN.cx + OUTER.rx * Math.cos(a)).toFixed(2)); satRef.current.setAttribute('cy', (SUN.cy + OUTER.ry * Math.sin(a)).toFixed(2)); } raf = requestAnimationFrame(tick); };
    const start = () => { if (!raf && inView && !document.hidden) raf = requestAnimationFrame(tick); }; const stop = () => { cancelAnimationFrame(raf); raf = 0; }; const onMove = (e: PointerEvent) => { const box = root.getBoundingClientRect(); target.x = ((e.clientX - box.left) / box.width) * 2 - 1; target.y = ((e.clientY - box.top) / box.height) * 2 - 1; }; const onVis = () => document.hidden ? stop() : start(); const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) start(); else stop(); });
    root.addEventListener('pointermove', onMove, { passive: true }); document.addEventListener('visibilitychange', onVis); io.observe(root); start(); return () => { stop(); io.disconnect(); root.removeEventListener('pointermove', onMove); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  return <div ref={rootRef} className={`${styles.root} ${className}`} aria-hidden="true"><svg className={styles.svg} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMaxYMax slice" focusable="false"><defs><linearGradient id={`${uid}-sun`} x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" style={{ stopColor: 'var(--hl-sun-hi)' }} /><stop offset="1" style={{ stopColor: 'var(--hl-sun-lo)' }} /></linearGradient>{[1, 2, 3, 4].map((n) => <linearGradient key={n} id={`${uid}-l${n}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: `var(--hl-l${n}-top)` }} /><stop offset="1" style={{ stopColor: `var(--hl-l${n}-bot)` }} /></linearGradient>)}</defs>
    <g className={styles.sunRise}><g ref={sunRef}><circle cx={SUN.cx} cy={SUN.cy} r={SUN.r} fill={`url(#${uid}-sun)`} /><circle className={styles.sunGlow} cx={SUN.cx} cy={SUN.cy} r={SUN.r + 16} fill="none" strokeWidth="1" style={{ stroke: 'var(--hl-sun)' }} /><g className={styles.fadeLate}><g className={styles.orbit} fill="none" strokeWidth="1.1" style={{ stroke: 'var(--hl-sun)' }}><ellipse className={styles.ring} pathLength={1} cx={SUN.cx} cy={SUN.cy} rx={OUTER.rx} ry={OUTER.ry} /><ellipse className={styles.ring} pathLength={1} cx={SUN.cx} cy={SUN.cy} rx={INNER.rx} ry={INNER.ry} /><line x1={SUN.cx - OUTER.rx - 24} y1={SUN.cy} x2={SUN.cx + OUTER.rx + 24} y2={SUN.cy} /><line x1={SUN.cx} y1={SUN.cy - OUTER.ry - 22} x2={SUN.cx} y2={SUN.cy - OUTER.ry + 4} /></g><circle ref={satRef} cx={SUN.cx + OUTER.rx * Math.cos(-.6)} cy={SUN.cy + OUTER.ry * Math.sin(-.6)} r="4.5" style={{ fill: 'var(--hl-ink)' }} /></g></g></g>
    {LAYERS.map((layer, i) => <g key={i} className={styles.layerIn} style={{ animationDelay: `${i * .09}s` }}><g ref={(el) => { layerRefs.current[i] = el; }}><path d={layer.fill} fill={`url(#${uid}-l${i + 1})`} />{layer.contours.map((d, j) => <path key={j} d={d} className={styles.contour} style={{ animationDuration: `${34 + i * 6 + j * 9}s`, opacity: .5 - i * .06 }} />)}</g></g>)}
  </svg></div>;
}
