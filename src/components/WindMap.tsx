'use client';

import { useEffect, useRef } from 'react';

export default function WindMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    if (!canvas || !host || !context) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const points = Array.from({ length: 22 }, (_, index) => ({ phase: index * .41, speed: .00012 + (index % 5) * .000018, offset: (index / 22) * Math.PI * 2 }));
    let width = 1; let height = 1; let dpr = 1; let frame = 0; let visible = true;
    const resize = () => { const rect = host.getBoundingClientRect(); width = rect.width; height = rect.height; dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = width * dpr; canvas.height = height * dpr; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const draw = (time: number) => { if (visible && !reduced.matches) { context.clearRect(0, 0, width, height); points.forEach((point, index) => { const y = height * (.08 + index / points.length * .88); context.beginPath(); for (let x = -10; x <= width + 10; x += 12) { const wave = Math.sin(x * .012 + time * point.speed + point.offset) * 7 + Math.sin(x * .004 - time * point.speed * .7) * 4; const py = y + wave; if (x === -10) context.moveTo(x, py); else context.lineTo(x, py); } context.strokeStyle = index % 7 === 0 ? 'rgba(53,58,53,.34)' : index % 3 === 0 ? 'rgba(182,75,54,.24)' : 'rgba(125,113,103,.24)'; context.lineWidth = index % 5 === 0 ? 1.2 : .7; context.stroke(); }); } frame = requestAnimationFrame(draw); };
    const resizeObserver = new ResizeObserver(resize); const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    resizeObserver.observe(host); visibility.observe(host); resize(); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); resizeObserver.disconnect(); visibility.disconnect(); };
  }, []);
  return <canvas className="wind-map" ref={canvasRef} aria-hidden="true" />;
}
