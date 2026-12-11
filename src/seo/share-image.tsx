/**
 * The image a link to the site shows on X, LinkedIn, Slack and the rest: the page's own headline on its dark
 * background with the strands' teal glow, the mark, the providers it brings together, and the waitlist call.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { COPY, type Lang } from '@/copy';

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 };

const PROVIDERS = ['Claude', 'Codex', 'Gemini', 'OpenRouter', 'DeepSeek'];

function interFile(weight: 500 | 600): Promise<Buffer> {
  return readFile(path.join(process.cwd(), `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`));
}

function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" stroke="#2dd4bf" strokeLinecap="round">
      <path d="M47 13A24 24 0 1 0 47 51" strokeWidth={10} />
      <path d="M57 18L31 32M59 32L31 32M57 46L31 32" strokeWidth={7} />
      <circle cx={30} cy={32} r={7} fill="#2dd4bf" stroke="none" />
    </svg>
  );
}

export async function shareImage(lang: Lang): Promise<ImageResponse> {
  const t = COPY[lang];
  const [regular, semibold] = await Promise.all([interFile(500), interFile(600)]);
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'radial-gradient(ellipse 80% 70% at 50% 120%, rgba(45,212,191,0.5), rgba(10,10,11,0) 70%), #0a0a0b',
          color: '#ededeb',
          fontFamily: 'Inter',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Mark size={44} />
          <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.02em' }}>Confra</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 76, fontWeight: 600, lineHeight: 1.04, letterSpacing: '-0.045em' }}>
          <span>{t.h1a}</span>
          <span style={{ color: '#9e9e9e' }}>{t.h1b}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            {PROVIDERS.map((name) => (
              <span key={name} style={{ padding: '8px 16px', borderRadius: 999, border: '1px solid rgba(255,255,255,0.12)', fontSize: 22, color: '#c8c8c6' }}>
                {name}
              </span>
            ))}
          </div>
          <span style={{ padding: '12px 24px', borderRadius: 999, background: '#ededeb', color: '#0a0a0b', fontSize: 24, fontWeight: 600 }}>{t.join}</span>
        </div>
      </div>
    ),
    {
      ...SHARE_IMAGE_SIZE,
      fonts: [
        { name: 'Inter', data: regular, weight: 500, style: 'normal' },
        { name: 'Inter', data: semibold, weight: 600, style: 'normal' },
      ],
    },
  );
}
