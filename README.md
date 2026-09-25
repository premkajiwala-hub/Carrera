# 911 Carrera — Scroll Showcase

A premium, Apple-style scroll-animation microsite for the **911 Carrera**, built as an
**unofficial, fan-made / educational concept showcase**. One cinematic film is pinned
through the top of the page and scrubbed by scroll — the camera moves around the car and
focuses on one component at a time (exterior → aerodynamics → engine → wheels & brakes →
interior → performance) — then flows into a full brand homepage (manifesto, origin, craft,
an 8-speed PDK visualisation, stats, spec table, quotes, gallery, CTA, footer).

> Not affiliated with, endorsed by, or sponsored by Porsche. "911 Carrera" is used
> nominatively for an educational design study. The video footage was supplied by the
> project owner. No Porsche logos/wordmarks were added into the site's own chrome.

## Tech stack
- **Next.js 15** (App Router) + **React 19**
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** (scroll-driven timeline)
- **Lenis** (smooth scroll, wired to the GSAP ticker)
- The film is a **448-frame WebP sequence** scrubbed on a `<canvas>` (see
  `src/components/useFrameSequence.ts`), so it stays crisp and fast.

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
```

## Build a static site (deployable anywhere)
```bash
npm run build      # outputs a fully static site to ./out
npx serve out      # preview the static build locally
```
`out/` is plain static files — host it on GitHub Pages, Netlify, Vercel, S3, etc.
(Open it through a web server, not `file://`, because the frames are `fetch`-ed.)

### Deploy under a sub-path (e.g. GitHub Pages `/repo/`)
```bash
NEXT_PUBLIC_BASE_PATH="/your-repo" npm run build
```
All asset paths are relative, so the sub-path build works without further changes.

## Where things live
```
public/frames/master/   448 WebP frames + manifest.json  (the scroll film)
public/img/             brand-page stills (crops of the film)
src/components/
  SmoothScroll.tsx       Lenis + GSAP ticker
  useFrameSequence.ts    frame loader / canvas scrubber
  FilmSection.tsx        pinned film + chapter captions (edit CAPS[] to retime)
  Transmission.tsx       8-speed PDK graphic beat
  Nav.tsx                sticky nav (fades in after the film)
  BrandSections.tsx      manifesto → specs → gallery → CTA → footer
  Reveal.tsx             scroll reveal for brand sections
src/app/{layout,page,globals.css}
```

## Regenerating the film
The film was assembled from the source clips with a cool, near-monochrome grade and
crossfade concat, then sliced to WebP. To rebuild it from new/replacement clips, re-run the
`build_film.py` pipeline (in the asset workspace) and copy `frames/master/` back into
`public/frames/master/`. Caption timing lives in `CAPS[]` in `FilmSection.tsx` (values are
scroll fractions 0–1).

## Notes
- Fonts (Sora / Inter) load from Google Fonts at runtime via a `<link>` in `layout.tsx`.
- Design tokens (sky-blue accent, dark palette) are CSS variables at the top of `globals.css`.
