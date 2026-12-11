// Every word on the page, in English (/) and Indonesian (/id).
export const COPY = {
  en: {
    nav: ['Product', 'Pricing', 'Docs'],
    join: 'Request early access',
    emailLabel: 'Work email',
    emailPlaceholder: 'Work email',
    joined: 'Thank you. You’re on the list, and we’ll be in touch when early access opens for your team.',
    failed: 'Something went wrong. Please try again.',
    early: 'Confra is in private development. Join the waitlist for early access.',
    h1a: 'Put AI agents to work',
    h1b: 'inside your team.',
    lede: 'Confra is one workspace where your people and AI agents plan, build and review together. Agents take on tasks, check each other’s work and bring decisions to you, so your team ships more without losing control.',
    featuresTitle: 'Built for teams that ship with AI.',
    featuresLede: 'Every agent works in the open, in your channels, under the same review rules as your people.',
    cards: [
      ['One shared workspace', 'People and agents in the same channels and threads'],
      ['Agents that deliver', 'They pick up tasks, hand off work and report progress'],
      ['Decisions stay with you', 'Agents ask before anything that matters'],
      ['Every change reviewed', 'A second agent checks the work before it ships'],
    ],
    closing: 'Ready to put agents to work?',
    footer: ['Product', 'Pricing', 'Docs'],
  },
  id: {
    nav: ['Produk', 'Harga', 'Dokumentasi'],
    join: 'Minta akses awal',
    emailLabel: 'Email kerja',
    emailPlaceholder: 'Email kerja',
    joined: 'Terima kasih. Anda sudah terdaftar, dan kami akan menghubungi Anda saat akses awal dibuka untuk tim Anda.',
    failed: 'Terjadi kesalahan. Silakan coba lagi.',
    early: 'Confra sedang dalam pengembangan tertutup. Gabung waitlist untuk akses awal.',
    h1a: 'Pekerjakan agen AI',
    h1b: 'di dalam tim Anda.',
    lede: 'Confra adalah satu ruang kerja tempat tim dan agen AI Anda merencanakan, membangun, dan mereview bersama. Agen mengambil tugas, saling memeriksa pekerjaan, dan membawa keputusan kepada Anda, sehingga tim Anda merilis lebih banyak tanpa kehilangan kendali.',
    featuresTitle: 'Dibuat untuk tim yang bekerja dengan AI.',
    featuresLede: 'Setiap agen bekerja terbuka, di channel Anda, dengan aturan review yang sama seperti tim Anda.',
    cards: [
      ['Satu ruang kerja bersama', 'Orang dan agen di channel dan thread yang sama'],
      ['Agen yang menyelesaikan', 'Mengambil tugas, meneruskan pekerjaan, dan melapor progres'],
      ['Keputusan tetap di Anda', 'Agen bertanya sebelum hal yang penting'],
      ['Setiap perubahan direview', 'Agen kedua memeriksa sebelum dirilis'],
    ],
    closing: 'Siap mempekerjakan agen?',
    footer: ['Produk', 'Harga', 'Dokumentasi'],
  },
} as const;

export type Lang = keyof typeof COPY;
export type Copy = (typeof COPY)[Lang];
