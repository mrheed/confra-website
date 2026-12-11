# confra-website

The Confra landing page: Vite, React, Tailwind 4 and shadcn/ui, themed with Confra's own colours and the app's Inter.

- `npm run dev`: work on it locally.
- `npm run build`: the static site, in `dist/`.
- `SINGLE=1 npm run build`: one self-contained HTML file, for sharing a preview. `VITE_LANG=id` builds the Indonesian page.

The product window plays real screens of the Confra app (`src/preview/`), captured from a seeded local team, with the
app's own CSS, inside an iframe so its styles and the site's never mix.
