'use client';

import { useEffect, useRef, useState, type Ref } from 'react';
import { SCREEN } from '@/preview/screen';

/**
 * The product, live: the captured app plays a short scene on a loop (an ask, a page, a question for you, your answer,
 * a review, shipped). It can't be clicked: it is a picture that moves, not a demo to get lost in.
 */
// On a phone the whole window would be too small to read, so it shows the conversation column only, larger.
const PHONE_WIDTH = 640;
const CHAT_COLUMN = { x: 372, width: 768 };

export function AppPreview({ frameRef, doc }: { frameRef: Ref<HTMLDivElement>; doc: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxWidth, setBoxWidth] = useState<number>(SCREEN.width);
  useEffect(() => {
    const box = boxRef.current;
    if (box === null) return;
    const watcher = new ResizeObserver(([entry]) => setBoxWidth(entry?.contentRect.width ?? SCREEN.width));
    watcher.observe(box);
    return () => watcher.disconnect();
  }, []);
  const phone = boxWidth < PHONE_WIDTH;
  const shown = phone ? CHAT_COLUMN : { x: 0, width: SCREEN.width };
  const scale = boxWidth / shown.width;
  return (
    <div ref={frameRef} className="relative mx-auto w-full max-w-6xl px-6">
      <div className="overflow-hidden rounded-2xl bg-card shadow-[0_0_0_1px_rgb(255_255_255/0.09),0_-24px_120px_-40px_rgb(45_212_191/0.55),0_60px_120px_-40px_#000]">
        <div className="flex h-10 items-center gap-2 px-4 text-xs text-muted-foreground">
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="size-2.5 rounded-full bg-white/12" />
          <span className="mx-auto rounded-md bg-white/5 px-6 py-0.5">confra.dev</span>
        </div>
        <div ref={boxRef} className="relative w-full overflow-hidden" style={{ aspectRatio: `${shown.width} / ${SCREEN.height}` }}>
          <iframe
            title="Confra"
            srcDoc={doc}
            tabIndex={-1}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
            style={{ width: SCREEN.width, height: SCREEN.height, transform: `translateX(${-shown.x * scale}px) scale(${scale})` }}
          />
        </div>
      </div>
    </div>
  );
}
