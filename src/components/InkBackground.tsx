'use client';

import { useEffect, useRef } from 'react';

export default function InkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)'); let width = 1; let height = 1; let dpr = 1; let frame = 0; let visible = document.visibilityState === 'visible'; let pointerX = .5; let pointerY = .5;
    const resize = () => { width = window.innerWidth; height = window.innerHeight; dpr = Math.min(window.devicePixelRatio || 1, 1.25); canvas.width = width * dpr; canvas.height = height * dpr; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const move = (event: PointerEvent) => { if (event.pointerType !== 'touch') { pointerX = event.clientX / width; pointerY = event.clientY / height; } };
    const draw = (time: number) => { if (visible && !reduced.matches) { context.clearRect(0, 0, width, height); const drift = time * .000018; const cx = width * (.72 + (pointerX - .5) * .025); const cy = height * (.28 + (pointerY - .5) * .02); for (let index = 0; index < 7; index += 1) { context.beginPath(); for (let x = -40; x <= width + 40; x += 18) { const y = cy + index * 32 + Math.sin(x * .006 + drift + index) * (18 + index * 4) + (x - cx) * .16; if (x === -40) context.moveTo(x, y); else context.lineTo(x, y); } context.strokeStyle = `rgba(37,41,37,${.025 - index * .002})`; context.lineWidth = 1; context.stroke(); } } frame = requestAnimationFrame(draw); };
    const resizeObserver = new ResizeObserver(resize); const pageVisibility = () => { visible = document.visibilityState === 'visible'; };
    resizeObserver.observe(document.documentElement); document.addEventListener('visibilitychange', pageVisibility); window.addEventListener('resize', resize); window.addEventListener('pointermove', move, { passive: true }); resize(); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); resizeObserver.disconnect(); document.removeEventListener('visibilitychange', pageVisibility); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={canvasRef} className="ink-background" aria-hidden="true" />;
}
