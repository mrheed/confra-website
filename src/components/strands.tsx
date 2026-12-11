'use client';

import { useEffect, useRef, type RefObject } from 'react';

interface Strand {
  start: [number, number];
  bend: [number, number];
  base: number;
  pulse: number;
  speed: number;
  colour: string;
  delay: number;
}

const COLOURS = ['#2dd4bf', '#5eead4', '#99f6e4', '#ecfeff'];

function pointOn(strand: Strand, focal: [number, number], t: number): [number, number] {
  const u = 1 - t;
  return [
    u * u * strand.start[0] + 2 * u * t * strand.bend[0] + t * t * focal[0],
    u * u * strand.start[1] + 2 * u * t * strand.bend[1] + t * t * focal[1],
  ];
}

/**
 * The hero's light: fine strands, people and agents, falling from the top and sides and meeting at one point, the
 * point the product window opens from. Pulses run along them into it, so work visibly arrives in one place. It is
 * the mark's own idea (lines meeting at a dot), drawn large. Still for reduced motion; it stops off screen.
 */
export function Strands({ focusRef }: { focusRef: RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const focus = focusRef.current;
    const context = canvas?.getContext('2d');
    if (canvas === null || focus === null || context === null || context === undefined) {
      return;
    }
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ratio = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;
    let focal: [number, number] = [0, 0];
    let strands: Strand[] = [];
    let frame = 0;
    let visible = true;
    const born = performance.now();

    const build = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      focal = [width / 2, focus.offsetTop + 1];
      strands = Array.from({ length: 96 }, (_, index) => {
        const side = index % 5 === 0 ? -1 : index % 5 === 1 ? 1 : 0;
        const start: [number, number] = side === 0
          ? [Math.random() * width, -20]
          : [side < 0 ? -20 : width + 20, Math.random() * focal[1] * 0.5];
        // each strand falls first and turns late, so they gather like threads into one point, not rays out of it
        const turn = 0.82 + Math.random() * 0.16;
        const bend: [number, number] = side === 0
          ? [start[0], focal[1] * turn]
          : [start[0] * 0.55 + focal[0] * 0.45, focal[1] * turn];
        return {
          start,
          bend,
          base: 0.03 + Math.random() * 0.06,
          pulse: Math.random(),
          speed: 0.12 + Math.random() * 0.28,
          colour: COLOURS[Math.floor(Math.random() * COLOURS.length)] ?? '#2dd4bf',
          delay: Math.abs(start[0] - focal[0]) / width * 0.9,
        };
      });
    };

    const draw = (time: number) => {
      const seconds = (time - born) / 1000;
      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';
      let arriving = 0;
      for (const strand of strands) {
        const grown = still ? 1 : Math.min(1, Math.max(0, (seconds - strand.delay) / 1.6));
        if (grown <= 0) {
          continue;
        }
        context.strokeStyle = strand.colour;
        context.globalAlpha = strand.base;
        context.lineWidth = 0.7;
        context.beginPath();
        const steps = 48;
        for (let step = 0; step <= steps * grown; step += 1) {
          const [x, y] = pointOn(strand, focal, step / steps);
          if (step === 0) context.moveTo(x, y); else context.lineTo(x, y);
        }
        context.stroke();
        if (still || grown < 1) {
          continue;
        }
        const head = (strand.pulse + seconds * strand.speed) % 1;
        if (head > 0.94) {
          arriving += 1;
        }
        for (let piece = 0; piece < 10; piece += 1) {
          const from = head - 0.07 * (piece + 1) / 10;
          const to = head - 0.07 * piece / 10;
          if (from < 0) break;
          const [x1, y1] = pointOn(strand, focal, from);
          const [x2, y2] = pointOn(strand, focal, to);
          context.globalAlpha = 0.55 * (1 - piece / 10) * head;
          context.lineWidth = 1.2;
          context.beginPath();
          context.moveTo(x1, y1);
          context.lineTo(x2, y2);
          context.stroke();
        }
      }
      // The point everything meets at, brighter as work arrives.
      const intro = still ? 1 : Math.min(1, Math.max(0, (seconds - 0.8) / 1.4));
      const glow = context.createRadialGradient(focal[0], focal[1], 0, focal[0], focal[1], 360);
      glow.addColorStop(0, `rgba(94, 234, 212, ${0.34 * intro + arriving * 0.01})`);
      glow.addColorStop(0.35, `rgba(45, 212, 191, ${0.1 * intro})`);
      glow.addColorStop(1, 'rgba(45, 212, 191, 0)');
      context.globalAlpha = 1;
      context.fillStyle = glow;
      context.fillRect(focal[0] - 360, focal[1] - 360, 720, 720);
      const edge = context.createLinearGradient(focal[0] - width * 0.38, 0, focal[0] + width * 0.38, 0);
      edge.addColorStop(0, 'rgba(94, 234, 212, 0)');
      edge.addColorStop(0.5, `rgba(236, 254, 255, ${0.9 * intro})`);
      edge.addColorStop(1, 'rgba(94, 234, 212, 0)');
      context.fillStyle = edge;
      context.fillRect(focal[0] - width * 0.38, focal[1] - 0.5, width * 0.76, 1);
      context.globalCompositeOperation = 'source-over';
      if (!still && visible) {
        frame = requestAnimationFrame(draw);
      }
    };

    build();
    frame = requestAnimationFrame(draw);
    const sizeWatcher = new ResizeObserver(() => { build(); if (still) requestAnimationFrame(draw); });
    sizeWatcher.observe(canvas);
    const screenWatcher = new IntersectionObserver(([entry]) => {
      const wasVisible = visible;
      visible = entry?.isIntersecting ?? true;
      if (visible && !wasVisible && !still) frame = requestAnimationFrame(draw);
    });
    screenWatcher.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      sizeWatcher.disconnect();
      screenWatcher.disconnect();
    };
  }, [focusRef]);
  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
