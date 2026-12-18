"use client";

import { useEffect, useRef } from "react";

export interface DyeWhorlProps {
  speed?: number;
  density?: number;
  stir?: number;
  paused?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

type Blob = { x: number; y: number; radius: number; phase: number; tone: number };

/** Lightweight ambient ink field. It keeps the supplied component's API and
 * interaction model while remaining safe on browsers without WebGL2. */
export default function DyeWhorl({ speed = 1, density = 1, stir = 1, paused = false, children, className = "", style }: DyeWhorlProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: 0.5, y: 0.5 });
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const blobs: Blob[] = Array.from({ length: 9 }, (_, index) => ({
      x: 0.08 + ((index * 0.173) % 0.84), y: 0.12 + ((index * 0.271) % 0.76),
      radius: 0.12 + (index % 3) * 0.035, phase: index * 2.4, tone: index % 2,
    }));
    let width = 1; let height = 1; let frame = 0; const start = performance.now();
    const resize = () => { const rect = canvas.parentElement?.getBoundingClientRect(); width = Math.max(1, rect?.width ?? window.innerWidth); height = Math.max(1, rect?.height ?? window.innerHeight); const dpr = Math.min(window.devicePixelRatio || 1, 1.5); canvas.width = width * dpr; canvas.height = height * dpr; context.setTransform(dpr, 0, 0, dpr, 0, 0); };
    const move = (event: PointerEvent) => { const rect = canvas.getBoundingClientRect(); pointer.current = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height }; };
    const draw = (now: number) => {
      const t = (now - start) * 0.00008 * speed;
      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(241,239,232,.3)"; context.fillRect(0, 0, width, height);
      if (!pausedRef.current) blobs.forEach((blob, index) => {
        const x = (blob.x + Math.sin(t * (0.7 + index * 0.04) + blob.phase) * 0.07 + (pointer.current.x - 0.5) * 0.018 * stir) * width;
        const y = (blob.y + Math.cos(t * (0.55 + index * 0.03) + blob.phase) * 0.08 + (pointer.current.y - 0.5) * 0.018 * stir) * height;
        const radius = blob.radius * Math.min(width, height) * (0.86 + Math.sin(t + blob.phase) * 0.08) * density;
        const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
        const alpha = 0.035 + (index % 3) * 0.009;
        gradient.addColorStop(0, `rgba(32,33,31,${alpha})`); gradient.addColorStop(0.55, `rgba(80,73,64,${alpha * 0.55})`); gradient.addColorStop(1, "rgba(32,33,31,0)");
        context.fillStyle = gradient; context.beginPath(); context.arc(x, y, radius, 0, Math.PI * 2); context.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    resize(); window.addEventListener("resize", resize); canvas.addEventListener("pointermove", move); frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); canvas.removeEventListener("pointermove", move); };
  }, [density, speed, stir]);

  return <div className={`relative isolate h-full w-full overflow-hidden bg-[var(--base-paper)] ${className}`} style={style}><canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 block h-full w-full pointer-events-none" />{children ? <div className="relative z-[1] h-full w-full">{children}</div> : null}</div>;
}

