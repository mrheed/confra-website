'use client';

import { useEffect, useRef } from 'react';
import { playArt, type Art } from '@/components/particles';
import { Card } from '@/components/ui/card';
import type { Copy } from '@/copy';

const ARTS: Art[] = ['mark', 'streams', 'ripples', 'check'];

function FeatureCard({ art, title, line }: { art: Art; title: string; line: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvasRef.current === null ? undefined : playArt(canvasRef.current, art)), [art]);
  return (
    <Card className="relative aspect-[5/4] gap-0 sm:aspect-[44/54] overflow-hidden rounded-2xl border-0 bg-[#0f0f10] py-0 shadow-[0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.05)]">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-6 top-6">
        <p className="text-[22px] font-medium leading-[1.15] tracking-[-0.02em]">{title}</p>
        <p className="mt-2 text-[15px] leading-snug text-muted-foreground">{line}</p>
      </div>
    </Card>
  );
}

export function FeatureCards({ t }: { t: Copy }) {
  return (
    <section id="features" className="mx-auto mt-28 w-full scroll-mt-24 max-w-6xl px-6 sm:mt-40">
      <div className="mb-12 max-w-3xl">
        <h2 className="text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-4xl md:text-5xl">{t.featuresTitle}</h2>
        <p className="mt-4 text-lg text-muted-foreground">{t.featuresLede}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.cards.map(([title, line], index) => (
          <FeatureCard key={title} art={ARTS[index] ?? 'mark'} title={title} line={line} />
        ))}
      </div>
    </section>
  );
}
