import { Heart } from 'lucide-react';
import { FooterLight } from '@/components/footer-light';
import { ConfraMark } from '@/components/mark';
import type { Copy } from '@/copy';

/**
 * The page's end: the mark and what Confra is, the links that lead somewhere real, the small print, and the name set
 * as large as the page allows, with the hero's light rising in front of it.
 */
export function SiteFooter({ t }: { t: Copy }) {
  return (
    <footer className="relative mt-32 overflow-hidden sm:mt-48">
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="#" className="flex items-center gap-2.5 text-xl font-semibold tracking-tight">
              <ConfraMark size={28} className="text-brand" />
              Confra
            </a>
            <p className="mt-4 max-w-64 text-pretty text-sm text-muted-foreground">{t.footerTagline}</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
            {t.footerColumns.map(([title, links]) => (
              <div key={title}>
                <p className="text-sm font-medium">{title}</p>
                <ul className="mt-4 space-y-2.5">
                  {links.map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <span>© 2026 Confra. {t.rights}</span>
          <a href="https://github.com/mrheed" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground sm:ml-auto">
            {t.builtWith}
            <Heart aria-label={t.love} className="size-3.5 fill-brand text-brand" />
            {t.by} <span className="text-foreground">Heed</span>
          </a>
        </div>
        <p className="mt-4 max-w-3xl text-pretty text-xs leading-relaxed text-muted-foreground">{t.trademarks}</p>
      </div>
      <div className="relative mt-10 h-[34vw] max-h-[460px] min-h-40 select-none" aria-hidden="true">
        <p className="absolute inset-x-0 bottom-[6%] text-center text-[25vw] font-semibold leading-none tracking-[-0.07em] text-foreground/90 [@media(min-width:1600px)]:text-[400px]">
          Confra
        </p>
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(ellipse_60%_55%_at_50%_100%,rgb(45_212_191/0.28),transparent_70%)]" />
        <FooterLight />
      </div>
    </footer>
  );
}
