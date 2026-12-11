import type { NextConfig } from 'next';

// The pages are rendered at build time (static); only /api/waitlist runs on request.
const config: NextConfig = { images: { unoptimized: true } };

export default config;
