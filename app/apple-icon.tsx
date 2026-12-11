import { ImageResponse } from 'next/og';

// The home-screen icon on iPhone and iPad: the mark on the site's dark ground (Apple doesn't take SVG here).
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0b' }}>
        <svg width={112} height={112} viewBox="0 0 64 64" fill="none" stroke="#2dd4bf" strokeLinecap="round">
          <path d="M47 13A24 24 0 1 0 47 51" strokeWidth={10} />
          <path d="M57 18L31 32M59 32L31 32M57 46L31 32" strokeWidth={7} />
          <circle cx={30} cy={32} r={7} fill="#2dd4bf" stroke="none" />
        </svg>
      </div>
    ),
    size,
  );
}
