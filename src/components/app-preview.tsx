import { useEffect, useMemo, useRef, useState, type Ref } from 'react';
import interUrl from '@/assets/inter.woff2?url';
import appCss from '@/preview/app.css?raw';
import launchHtml from '@/preview/launch.html?raw';
import openAskHtml from '@/preview/open-ask.html?raw';
import sceneJs from '@/preview/scene.js?raw';

// The screen the capture was taken at; the frame scales it to fit, so it looks the same at any width.
const SCREEN = { width: 1280, height: 760 };

// The real app's #launch screen, its own CSS and font, in a frame of its own so its styles and the site's never mix.
function previewDocument(): string {
  const css = appCss.replace('url(__INTER__)', `url(${interUrl})`);
  const scene = `const OPEN_ASK = ${JSON.stringify(openAskHtml)};\n${sceneJs}`;
  return `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><style>${css}
html,body{overflow:hidden}*{cursor:default!important}</style></head><body>${launchHtml}<script>${scene.replaceAll('</', '<\\/')}</script></body></html>`;
}

/**
 * The product, live: the captured app plays a short scene on a loop (an ask, a page, a question for you, your answer,
 * a review, shipped). It can't be clicked: it is a picture that moves, not a demo to get lost in.
 */
export function AppPreview({ frameRef }: { frameRef: Ref<HTMLDivElement> }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const doc = useMemo(previewDocument, []);
  useEffect(() => {
    const box = boxRef.current;
    if (box === null) return;
    const watcher = new ResizeObserver(([entry]) => setScale((entry?.contentRect.width ?? SCREEN.width) / SCREEN.width));
    watcher.observe(box);
    return () => watcher.disconnect();
  }, []);
  return (
    <div ref={frameRef} className="relative mx-auto w-full max-w-6xl px-6">
      <div className="overflow-hidden rounded-2xl bg-card shadow-[0_0_0_1px_rgb(255_255_255/0.09),0_-24px_120px_-40px_rgb(45_212_191/0.55),0_60px_120px_-40px_#000]">
        <div className="flex h-10 items-center gap-2 px-4 text-xs text-muted-foreground">
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="mx-auto rounded-md bg-white/5 px-6 py-0.5">confra.dev</span>
        </div>
        <div ref={boxRef} className="relative w-full" style={{ aspectRatio: `${SCREEN.width} / ${SCREEN.height}` }}>
          <iframe
            title="Confra"
            srcDoc={doc}
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
            style={{ width: SCREEN.width, height: SCREEN.height, transform: `scale(${scale})` }}
          />
        </div>
      </div>
    </div>
  );
}
