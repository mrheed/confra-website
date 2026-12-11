'use client';

import { useEffect, useRef } from 'react';
import { playArt, type Art } from '@/components/particles';
import type { Copy } from '@/copy';

const ARTS: Art[] = ['mark', 'streams', 'ripples', 'check'];

// One feature as a row: its name, one line, and its picture, set apart by a hairline instead of a card.
function FeatureRow({ art, title, line }: { art: Art; title: string; line: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvasRef.current === null ? undefined : playArt(canvasRef.current, art, 1)), [art]);
  return (
    <li className="grid items-center gap-4 border-t border-white/10 py-8 sm:grid-cols-[1fr_1fr_200px] sm:gap-8">
      <p className="text-2xl font-medium tracking-[-0.02em] sm:text-[28px]">{title}</p>
      <p className="text-pretty text-base text-muted-foreground sm:text-lg">{line}</p>
      <div className="relative h-28 w-full sm:h-24">
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      </div>
    </li>
  );
}

export function FeatureCards({ t }: { t: Copy }) {
  return (
    <section id="features" className="mx-auto mt-28 w-full max-w-6xl scroll-mt-24 px-6 sm:mt-40">
      <div className="mb-12 max-w-3xl">
        <h2 className="text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-4xl md:text-5xl">{t.featuresTitle}</h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">{t.featuresLede}</p>
      </div>
      <ul className="border-b border-white/10">
        {t.cards.map(([title, line], index) => (
          <FeatureRow key={title} art={ARTS[index] ?? 'mark'} title={title} line={line} />
        ))}
      </ul>
    </section>
  );
}
