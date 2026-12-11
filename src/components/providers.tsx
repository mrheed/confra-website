import { Check } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { Copy } from '@/copy';
import { PROVIDER_LOGO } from '@/components/provider-logos';

// Each provider's own colour: the lines that run from its subscription into the channel.
const PROVIDER_COLOUR: Record<string, string> = {
  claude: '#d97757',
  codex: '#10a37f',
  gemini: '#4285f4',
};

function Avatar({ id, name }: { id: string; name: string }) {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] shadow-[0_0_0_1px_rgb(255_255_255/0.06)]">
      <img src={PROVIDER_LOGO[id]} alt={name} width={20} height={20} className="size-5" />
    </span>
  );
}

// "@codex" in a message is drawn as the app draws a mention.
function MessageText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(@\w+)/).map((part, index) =>
        part.startsWith('@')
          ? <span key={index} className="rounded bg-brand/15 px-1 text-brand-soft">{part}</span>
          : part,
      )}
    </>
  );
}

// Three subscriptions, signed in once, joining one channel: the lines between them carry a slow pulse downward.
function Converge() {
  const paths = ['M60 0 C60 40 180 30 180 72', 'M180 0 L180 72', 'M300 0 C300 40 180 30 180 72'];
  return (
    <svg viewBox="0 0 360 72" className="h-14 w-full" preserveAspectRatio="none" aria-hidden="true">
      {paths.map((path, index) => (
        <g key={path}>
          <path d={path} fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path
            d={path}
            fill="none"
            stroke={Object.values(PROVIDER_COLOUR)[index]}
            strokeWidth="1.5"
            strokeDasharray="10 90"
            pathLength={100}
            vectorEffect="non-scaling-stroke"
            className="motion-safe:animate-[converge_2.4s_linear_infinite]"
            style={{ animationDelay: `${index * 0.8}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

export function Providers({ t }: { t: Copy }) {
  const p = t.providers;
  return (
    <section id="providers" className="mx-auto mt-28 grid scroll-mt-24 w-full max-w-6xl items-center gap-12 px-6 sm:mt-40 md:grid-cols-[1fr_1.05fr] md:gap-16">
      <div>
        <Badge variant="outline" className="rounded-full border-brand/30 px-3 py-1 text-brand-soft">{p.badge}</Badge>
        <h2 className="mt-6 text-balance text-[34px] font-medium leading-[1.08] tracking-[-0.035em] sm:text-4xl md:text-5xl">{p.title}</h2>
        <p className="mt-5 text-lg text-muted-foreground">{p.lede}</p>
        <ul className="mt-8 space-y-3">
          {p.points.map((point, index) => (
            <li key={point} className="flex items-start gap-3 text-[15px]">
              <Check className="mt-1 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {point}
                {/* signing in with Codex and Gemini subscriptions isn't built yet; the rest works today */}
                {index === 0 && <span className="whitespace-nowrap rounded-full bg-white/[0.06] px-2 py-0.5 text-xs text-muted-foreground">{p.soon}</span>}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Card className="gap-0 rounded-2xl border-0 bg-[#0f0f10] p-3 sm:p-5 shadow-[0_0_0_1px_rgb(255_255_255/0.07),inset_0_1px_0_rgb(255_255_255/0.05)]">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {p.chat.map(([id, name]) => (
            <div key={id} className="min-w-0 rounded-xl bg-white/[0.03] p-2.5 sm:p-3 shadow-[0_0_0_1px_rgb(255_255_255/0.06)]">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center">
                <Avatar id={id} name={name} />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="text-xs text-muted-foreground">{p.subscription}</p>
                </div>
              </div>
              <p className="mt-3 flex items-center gap-1.5 whitespace-nowrap text-[11px] text-muted-foreground sm:text-xs">
                <span className="size-1.5 rounded-full bg-emerald-400" />
                {p.signedIn}
              </p>
            </div>
          ))}
        </div>
        <Converge />
        <div className="rounded-xl bg-[#181818] shadow-[0_0_0_1px_rgb(255_255_255/0.06)]">
          <p className="border-b border-white/5 px-4 py-2.5 text-sm text-muted-foreground"># {p.channel}</p>
          <div className="space-y-4 p-4">
            {p.chat.map(([id, name, text]) => (
              <div key={id} className="flex gap-3">
                <Avatar id={id} name={name} />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{name}</p>
                  <p className="text-sm leading-snug text-foreground/85"><MessageText text={text} /></p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </section>
  );
}
