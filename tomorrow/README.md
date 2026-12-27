# Tomorrow

Know what's next. A consumer news and world-intelligence product that pairs
verified reporting with prediction-market expectations.

**Status: design prototype.** The website runs on a mock dataset. Every
company, product, source, event and market in `apps/web/src/data/mock.ts` is
fictional, and all probabilities are synthetic. No live data provider is
connected.

## Run the website

```bash
cd tomorrow/apps/web
npm install
npm run dev        # http://localhost:3000
```

## Layout

- `apps/web` — public website (Next.js App Router, TypeScript, plain CSS with design tokens in `src/app/globals.css`)
  - `src/data/mock.ts` — demo stories, markets, events, monitors
  - `src/lib/series.ts` — deterministic synthetic probability series
  - `src/components` — header, story plates, sparkline, probability chart, follow button
- `tools/generate-sky.cjs` — renders the procedural sky used in the hero (`apps/web/public/sky/day.jpg`)
- `tools/shot.cjs` — screenshot helper (expects the dev server on port 3100)
- `docs/screenshots` — progress screenshots

## Design decisions so far

- Geist for interface, headlines and numerals; Newsreader for standfirsts, long-form body and the greeting.
- The sky is generated, not photographed, so there is no image licence to clear.
- Story images are abstract illustrations standing in for licensed editorial photography. They never depict a real event.
- Green and red mark numerical direction only, always with an arrow and words.
- Sparklines on full 0–100 scale by default so small moves are not exaggerated.
