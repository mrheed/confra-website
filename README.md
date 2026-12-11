# confra-website

The Confra waitlist page: Next.js (static export, for Vercel), Tailwind 4 and shadcn/ui, themed with Confra's own
colours and the app's Inter. English at `/`, Indonesian at `/id`.

- `npm run dev`: work on it locally.
- `npm run build`: the static site, in `out/`. Set `NEXT_PUBLIC_WAITLIST_URL` to the Confra server's waitlist route;
  without it the form only shows its thanks.
- `node scripts/build-preview.mjs <dir>`: the same page as one self-contained HTML file per language, for a share link.

The product window plays real screens of the Confra app (`src/preview/`), captured from a seeded local team, with the
app's own CSS, inside an iframe so its styles and the site's never mix.
