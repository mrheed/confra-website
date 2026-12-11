import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

const MARK = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 fill=%22none%22 stroke=%22%232dd4bf%22 stroke-linecap=%22round%22%3E%3Cpath d=%22M47 13A24 24 0 1 0 47 51%22 stroke-width=%2210%22/%3E%3Cpath d=%22M57 18L31 32M59 32L31 32M57 46L31 32%22 stroke-width=%227%22/%3E%3Ccircle cx=%2230%22 cy=%2232%22 r=%227%22 fill=%22%232dd4bf%22 stroke=%22none%22/%3E%3C/svg%3E';

export const metadata: Metadata = {
  title: 'Confra',
  description: 'Your team and its agents, in one room. Join the waitlist.',
  icons: { icon: MARK },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
