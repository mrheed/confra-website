'use client';

import { useRef } from 'react';
import { AppPreview } from '@/components/app-preview';
import { FeatureCards } from '@/components/feature-cards';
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
        <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-28 pt-28 text-center md:pt-36">
          <h1 className="text-[44px] font-medium leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-[80px]">
            {t.h1a}
            <br />
            <span className="text-muted-foreground">{t.h1b}</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">{t.lede}</p>
          <div id="waitlist" className="mt-10 flex w-full flex-col items-center gap-4">
            <WaitlistForm id="email-top" t={t} lang={lang} />
            <p className="max-w-md text-sm text-muted-foreground">{t.early}</p>
          </div>
        </section>
        <AppPreview frameRef={frameRef} doc={previewDoc} />
      </div>
      <FeatureCards t={t} />
      <section className="mx-auto mt-48 flex max-w-4xl flex-col items-center px-6 text-center">
        <ConfraMark size={40} className="text-brand" />
        <h2 className="mt-8 text-5xl font-medium tracking-[-0.04em] md:text-6xl">{t.closing}</h2>
        <div className="mt-10 flex w-full justify-center"><WaitlistForm id="email-bottom" t={t} lang={lang} /></div>
      </section>
      <footer className="mx-auto mt-40 flex w-full max-w-6xl flex-wrap items-center gap-6 px-6 py-10 text-sm text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground"><ConfraMark size={16} className="text-brand" />Confra</span>
        <nav className="ml-auto flex gap-6">{t.footer.map((item) => <a key={item} href="#" className="hover:text-foreground">{item}</a>)}</nav>
      </footer>
    </div>
  );
}
