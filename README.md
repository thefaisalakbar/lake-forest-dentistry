# Lake Forest Dentistry

This is the Lake Forest Family Dentistry marketing site built with Vite + React.

What I updated
- Added service thumbnails sourced from the provided `Media` images and moved them to `public/images/`.
- Updated `src/App.jsx` to render thumbnails in the **/ What we treat** (`#services`) section.
- Added `.gitignore` to avoid committing `node_modules`.

Run locally

```bash
npm install
npm run dev
```

Deploy

The project is deployed on Vercel. To redeploy from your machine:

```bash
npx vercel --prod
```

Notes
- Images are stored in `public/images/` and referenced from `src/App.jsx`.
- If a particular service image is not showing, check the browser console for 404s and confirm the filename in `public/images/` matches the path in `src/App.jsx`.

- Confirmed thumbnails are present in `public/images/` and pushed to GitHub (2026-08-15).

License: no license specified — add one if you plan to publish.
