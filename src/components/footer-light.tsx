'use client';

import { useEffect, useRef } from 'react';

const COLOURS = ['#2dd4bf', '#5eead4', '#99f6e4'];

interface Rise {
  x: number;
  lean: number;
  height: number;
  base: number;
  speed: number;
  colour: string;
  delay: number;
}

/**
 * The footer's light: the hero's strands again, now rising from the bottom edge in front of the wordmark, so the page
 * ends in the same light it opened with. Thicker and brighter at the foot, fading as they climb. Still for reduced
 * motion; it stops off screen.
 */
export function FooterLight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (canvas === null || context === null || context === undefined) {
      return;
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ratio = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;
    let rises: Rise[] = [];
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(width / 14);
      rises = Array.from({ length: count }, (_, index) => {
        const x = ((index + Math.random() * 0.8) / count) * width;
        const fromCentre = (x - width / 2) / (width / 2);
        return {
          x,
          lean: fromCentre * (40 + Math.random() * 80),
          // taller at the sides, low in the middle: a valley the wordmark sits in
          height: height * (0.25 + Math.abs(fromCentre) ** 1.4 * 0.7 + Math.random() * 0.12),
          base: 0.1 + Math.random() * 0.28,
          speed: 0.00006 + Math.random() * 0.00012,
          colour: COLOURS[index % COLOURS.length] ?? '#2dd4bf',
          delay: Math.random(),
        };
      });
    };
    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      for (const rise of rises) {
        const top: [number, number] = [rise.x + rise.lean, height - rise.height];
        const bend: [number, number] = [rise.x, height - rise.height * 0.55];
        const fade = context.createLinearGradient(0, height, 0, top[1]);
        fade.addColorStop(0, `${rise.colour}${Math.round(rise.base * 255).toString(16).padStart(2, '0')}`);
        fade.addColorStop(1, `${rise.colour}00`);
        context.strokeStyle = fade;
        context.lineWidth = 1;
        context.beginPath();
        context.moveTo(rise.x, height);
        context.quadraticCurveTo(bend[0], bend[1], top[0], top[1]);
        context.stroke();
        if (!still) {
          const t = (now * rise.speed + rise.delay) % 1;
          const u = 1 - t;
          const px = u * u * rise.x + 2 * u * t * bend[0] + t * t * top[0];
          const py = u * u * height + 2 * u * t * bend[1] + t * t * top[1];
          context.fillStyle = `${rise.colour}${Math.round((1 - t) * 200).toString(16).padStart(2, '0')}`;
          context.fillRect(px - 0.75, py - 3, 1.5, 6);
        }
      }
    };
    let frame = 0;
    let visible = false;
    const loop = (now: number) => {
      draw(now);
      if (visible && !still) frame = requestAnimationFrame(loop);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    const sizer = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    sizer.observe(canvas);
    watcher.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      watcher.disconnect();
      sizer.disconnect();
    };
  }, []);
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
