import type { NextConfig } from 'next';

// A static site: every page is rendered at build time, so Vercel serves it as files.
const config: NextConfig = { output: 'export', images: { unoptimized: true } };

export default config;
