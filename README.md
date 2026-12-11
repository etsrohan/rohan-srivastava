# Rohan Srivastava — Portfolio

A Next.js portfolio with a WebGL ceramic portrait, selected backend work, and developer workshops.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. Before shipping, run `npm run lint`, `npm run build`, and `node --test src/app/*.test.ts` (Node 22.18 or later for the TypeScript tests).

- `src/app/portfolio-content.ts` holds the public copy and links. Career details are based on the Notion full resume; the previous portfolio supplies the workshop video IDs.
- `src/app/portfolio-motion.tsx` scopes Framer Motion to button feedback and honors reduced motion. The hero’s existing pause control governs the 3D portrait.
- `public/images/work/` contains Higgsfield editorial illustrations. `public/images/talks/` contains YouTube thumbnails; each player loads only after activation.
- `docs/resume.html` is the print source for the two-page US Letter PDF in `public/resume/`. When updating it, use print at 100% with browser headers and footers off, and check the page count before replacing the download.
