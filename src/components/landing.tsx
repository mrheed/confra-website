'use client';

import { Heart } from 'lucide-react';
import { useRef } from 'react';
import { AppPreview } from '@/components/app-preview';
import { FeatureCards } from '@/components/feature-cards';
import { Providers } from '@/components/providers';
import { SiteHeader } from '@/components/header';
import { ConfraMark } from '@/components/mark';
import { Strands } from '@/components/strands';
import { WaitlistForm } from '@/components/waitlist-form';
import type { Copy, Lang } from '@/copy';

// The whole page; client-side because the hero's light needs to know where the product window sits.
export function Landing({ t, lang, previewDoc }: { t: Copy; lang: Lang; previewDoc: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative overflow-x-clip">
      <div className="relative">
        <Strands focusRef={frameRef} />
        <SiteHeader t={t} />
        <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-20 text-center sm:pb-28 sm:pt-28 md:pt-36">
          <h1 className="text-[40px] font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl md:text-[80px]">
            <span className="block text-balance">{t.h1a}</span>
            <span className="block text-balance text-muted-foreground">{t.h1b}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:mt-8 sm:text-lg md:text-xl">{t.lede}</p>
          <div id="waitlist" className="mt-10 flex w-full flex-col items-center gap-4">
            <WaitlistForm id="email-top" t={t} lang={lang} />
            <p className="max-w-md text-sm text-muted-foreground">{t.early}</p>
          </div>
        </section>
        <AppPreview frameRef={frameRef} doc={previewDoc} />
      </div>
      <Providers t={t} />
      <FeatureCards t={t} />
      <section className="mx-auto mt-32 flex max-w-4xl flex-col items-center px-6 text-center sm:mt-48">
        <ConfraMark size={40} className="text-brand" />
        <h2 className="mt-8 text-balance text-4xl font-medium tracking-[-0.04em] sm:text-5xl md:text-6xl">{t.closing}</h2>
        <div className="mt-10 flex w-full justify-center"><WaitlistForm id="email-bottom" t={t} lang={lang} /></div>
      </section>
      <footer className="mx-auto mt-28 flex w-full max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-muted-foreground sm:mt-40 sm:flex-row sm:gap-6">
        <span className="flex items-center gap-2 text-foreground"><ConfraMark size={16} className="text-brand" />Confra</span>
        <nav className="flex gap-6">{t.footer.map((item) => <a key={item} href="#" className="hover:text-foreground">{item}</a>)}</nav>
        <a href="https://github.com/mrheed" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground sm:ml-auto">
          {t.builtWith}
          <Heart aria-label={t.love} className="size-3.5 fill-brand text-brand" />
          {t.by} <span className="text-foreground">Heed</span>
        </a>
      </footer>
    </div>
  );
}
