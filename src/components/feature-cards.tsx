import { useEffect, useRef } from 'react';
import { ConfraMark } from '@/components/mark';
import { playArt, type Art } from '@/components/particles';
import { Card } from '@/components/ui/card';
import { copy } from '@/copy';

const ARTS: Art[] = ['mark', 'streams', 'ripples', 'check'];

function FeatureCard({ art, number, title, line }: { art: Art; number: string; title: string; line: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => (canvasRef.current === null ? undefined : playArt(canvasRef.current, art)), [art]);
  return (
    <Card className="relative aspect-[44/54] gap-0 overflow-hidden rounded-2xl border-0 bg-black py-0 shadow-[0_0_0_1px_rgb(255_255_255/0.06)]">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-6 top-6 flex justify-between gap-3">
        <div>
          <p className="whitespace-pre-line text-[26px] leading-[1.1] tracking-[-0.02em]">{title}</p>
          <p className="mt-2 text-sm text-muted-foreground">{line}</p>
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">{number}</span>
      </div>
      <div className="pointer-events-none absolute bottom-5 left-6 flex items-center gap-2 text-[15px]">
        <ConfraMark size={18} />
        Confra
      </div>
    </Card>
  );
}

export function FeatureCards() {
  return (
    <section className="mx-auto mt-40 w-full max-w-6xl px-6">
      <div className="mb-12 grid gap-4 md:grid-cols-[1.5fr_1fr] md:items-end">
        <h2 className="text-4xl font-medium tracking-[-0.035em] md:text-5xl">{copy.featuresTitle}</h2>
        <p className="max-w-md text-lg text-muted-foreground md:justify-self-end">{copy.featuresLede}</p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {copy.cards.map(([title, line], index) => (
          <FeatureCard key={title} art={ARTS[index] ?? 'mark'} number={`00${index + 1}`} title={title} line={line} />
        ))}
      </div>
    </section>
  );
}
