import { useRef } from 'react';
import { AppPreview } from '@/components/app-preview';
import { FeatureCards } from '@/components/feature-cards';
import { SiteHeader } from '@/components/header';
import { ConfraMark } from '@/components/mark';
import { Strands } from '@/components/strands';
import { Button } from '@/components/ui/button';
import { copy } from '@/copy';

export function App() {
  const frameRef = useRef<HTMLDivElement>(null);
  return (
    <div className="relative overflow-x-clip">
      <div className="relative">
        <Strands focusRef={frameRef} />
        <SiteHeader />
        <section className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 pb-28 pt-28 text-center md:pt-36">
          <h1 className="text-[44px] font-medium leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-[80px]">
            {copy.h1a}
            <br />
            <span className="text-muted-foreground">{copy.h1b}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">{copy.lede}</p>
          <Button size="lg" className="mt-10 h-12 rounded-full px-7 text-base">{copy.start}</Button>
        </section>
        <AppPreview frameRef={frameRef} />
      </div>
      <FeatureCards />
      <section className="mx-auto mt-48 flex max-w-4xl flex-col items-center px-6 text-center">
        <ConfraMark size={40} className="text-brand" />
        <h2 className="mt-8 text-5xl font-medium tracking-[-0.04em] md:text-7xl">{copy.closing}</h2>
        <Button size="lg" className="mt-10 h-12 rounded-full px-7 text-base">{copy.start}</Button>
      </section>
      <footer className="mx-auto mt-40 flex w-full max-w-6xl flex-wrap items-center gap-6 px-6 py-10 text-sm text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground"><ConfraMark size={16} className="text-brand" />Confra</span>
        <nav className="ml-auto flex gap-6">{copy.footer.map((item) => <a key={item} href="#" className="hover:text-foreground">{item}</a>)}</nav>
      </footer>
    </div>
  );
}
