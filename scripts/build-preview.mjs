/**
 * Builds a one-file preview of the page (for a share link), in each language: the same components as the Next.js
 * site, bundled with esbuild, the Tailwind CSS compiled from app/globals.css, and the font inlined.
 * Usage: node scripts/build-preview.mjs <out-dir>
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { build } from 'esbuild';

const outDir = process.argv[2] ?? 'preview';
const font = `data:font/woff2;base64,${readFileSync('public/fonts/inter.woff2').toString('base64')}`;
const siteFont = `data:font/woff2;base64,${readFileSync('public/fonts/schibsted-grotesk.woff2').toString('base64')}`;
const css = execFileSync('npx', ['@tailwindcss/cli', '-i', 'app/globals.css', '--minify'], { encoding: 'utf8' }).replaceAll('/fonts/schibsted-grotesk.woff2', siteFont);
const read = (name) => readFileSync(join('src/preview', name), 'utf8');
const appCss = read('app.css').replace('url(__INTER__)', `url(${font})`);
const scene = `const OPEN_ASK = ${JSON.stringify(read('open-ask.html'))};\n${read('scene.js')}`;
const doc = `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><style>${appCss}
html,body{overflow:hidden}*{cursor:default!important}</style></head><body>${read('launch.html')}<script>${scene.replaceAll('</', '<\\/')}</script></body></html>`;

for (const lang of ['en', 'id']) {
  const bundle = await build({
    entryPoints: ['scripts/preview-entry.tsx'],
    bundle: true, minify: true, write: false, format: 'iife', jsx: 'automatic',
    alias: { '@': './src' },
    define: { PREVIEW_DOC: JSON.stringify(doc), PREVIEW_LANG: JSON.stringify(lang), 'process.env.NEXT_PUBLIC_WAITLIST_URL': '""', 'process.env.NODE_ENV': '"production"' },
  });
  const js = bundle.outputFiles[0].text.replaceAll('</script', '<\\/script');
  const page = `<!doctype html><html lang="${lang}" class="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Confra</title><style>${css}</style></head><body><div id="root"></div><script>${js}</script></body></html>`;
  writeFileSync(join(outDir, lang === 'en' ? 'confra-landing.html' : 'confra-landing.id.html'), page);
}
