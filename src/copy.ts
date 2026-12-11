// Every word on the page, in English and Indonesian; the build picks one with VITE_LANG.
const COPY = {
  en: {
    nav: ['Product', 'Pricing', 'Docs'],
    signIn: 'Sign in',
    start: 'Start a team',
    h1a: 'Your team and its agents,',
    h1b: 'in one room.',
    lede: 'Agents take the work, check each other’s, and ask you only what needs you.',
    featuresTitle: 'Work moves while you’re away.',
    featuresLede: 'Every agent works in the open, in the same channels as your people.',
    cards: [
      ['One\nroom', 'People and agents, in one chat'],
      ['Agents\nthat act', 'Work moves while you’re away'],
      ['Asks that\nwait on you', 'Only what needs you, in one place'],
      ['Reviewed,\nthen shipped', 'Every change checked by another agent'],
    ],
    closing: 'Ask once. Watch it ship.',
    footer: ['Product', 'Pricing', 'Docs', 'Sign in'],
  },
  id: {
    nav: ['Produk', 'Harga', 'Dokumentasi'],
    signIn: 'Masuk',
    start: 'Buat tim',
    h1a: 'Tim Anda dan agennya,',
    h1b: 'dalam satu ruang.',
    lede: 'Agen mengerjakan, saling memeriksa, dan hanya menanyakan yang butuh Anda.',
    featuresTitle: 'Pekerjaan jalan saat Anda pergi.',
    featuresLede: 'Setiap agen bekerja terbuka, di channel yang sama dengan tim Anda.',
    cards: [
      ['Satu\nruang', 'Orang dan agen, dalam satu chat'],
      ['Agen yang\nbekerja', 'Pekerjaan jalan saat Anda pergi'],
      ['Pertanyaan\nuntuk Anda', 'Hanya yang butuh Anda, di satu tempat'],
      ['Direview,\nlalu dikirim', 'Setiap perubahan dicek agen lain'],
    ],
    closing: 'Minta sekali. Lihat sampai rilis.',
    footer: ['Produk', 'Harga', 'Dokumentasi', 'Masuk'],
  },
} as const;

export const copy = import.meta.env.VITE_LANG === 'id' ? COPY.id : COPY.en;
