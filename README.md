# Our Nine Months — a Pinterest-style board for Kira

A masonry board of memories, little things, letters, promises and tomorrows. Search, filter by board, **Save** pins (hearts), open any pin for the full note or letter, and **+ Create** your own pins with photos (stored on the device only).

## Run
```bash
cd anniversary-pins
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/ (deploy to Vercel/Netlify)
```

## Make it yours
- Photos: put files in `public/pins/` — `poojan-kira.webp`, `kira-01.webp`, `month-01.webp` … `month-09.webp`, `future-mornings.webp` … (see `src/data/pins.ts` and `src/data/future.ts`). Missing photos show a soft placeholder.
- Words: `src/data/pins.ts` (memory captions are placeholders — write the real ones), `letters.ts`, `notes.ts`, `promises.ts`, `future.ts`.
- Colours: top of `src/styles.css` (navy `#28374D` and raspberry `#DE0142`).

Privacy: a deployed site is readable by anyone with the URL. Use host-level password protection if that matters.
