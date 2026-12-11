'use client';

import { useRef } from 'react';
import { AppPreview } from '@/components/app-preview';
import { FeatureCards } from '@/components/feature-cards';
import { Providers } from '@/components/providers';
import { SiteFooter } from '@/components/site-footer';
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
            <p className="max-w-md text-balance text-sm text-muted-foreground">{t.early}</p>
          </div>
        </section>
        <div id="product" className="scroll-mt-24"><AppPreview frameRef={frameRef} doc={previewDoc} /></div>
      </div>
      <Providers t={t} />
      <FeatureCards t={t} />
      <section id="join" className="mx-auto mt-32 flex max-w-4xl scroll-mt-24 flex-col items-center px-6 text-center sm:mt-48">
        <ConfraMark size={40} className="text-brand" />
        <h2 className="mt-8 text-balance text-4xl font-medium tracking-[-0.04em] sm:text-5xl md:text-6xl">{t.closing}</h2>
        <div className="mt-10 flex w-full justify-center"><WaitlistForm id="email-bottom" t={t} lang={lang} /></div>
      </section>
      <SiteFooter t={t} />
    </div>
  );
}
