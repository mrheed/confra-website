import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const HERE = join(process.cwd(), 'src', 'preview');
const read = (name: string) => readFileSync(join(HERE, name), 'utf8');

/**
 * The real app's #launch screen, captured from a seeded local team, with its own CSS and font and the scene that plays
 * it. Read at build time; the frame on the page shows it in an iframe so its styles and the site's never mix.
 */
export function previewDocument(): string {
  const css = read('app.css').replace('url(__INTER__)', 'url(/fonts/inter.woff2)');
  const scene = `const OPEN_ASK = ${JSON.stringify(read('open-ask.html'))};\n${read('scene.js')}`;
  return `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><style>${css}
html,body{overflow:hidden}*{cursor:default!important}</style></head><body>${read('launch.html')}<script>${scene.replaceAll('</', '<\\/')}</script></body></html>`;
}
