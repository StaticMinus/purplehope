# Purple Hope Women Empowerment Initiative Nigeria — website

The source for purplehopenigeria.org: Vite, React 19 and TypeScript, with motion built on GSAP and Lenis.

## Work on it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck, then build the site into dist/
npm run preview    # serve dist/ locally
```

## Where things live

| Path | What it holds |
| --- | --- |
| `src/content/site.ts` | Most page copy and facts: programs, chapters, values, partners, documents. |
| `src/content/news.ts` | The field reports on Latest (text, photographs, takeaways). |
| `src/content/media.ts` | The three field films and the photo lookup. |
| `src/pages/` | One file per page. Who We Are and What We Do have their own folders. |
| `src/components/` | Shared parts: header, footer, photo, stamp, lightbox, video player and others. |
| `src/motion/engine.ts` | All motion. Elements opt in with `data-reveal`, `data-count`, `data-parallax` and similar attributes. |
| `src/styles/` | `tokens.css` (colours, type, spacing), `base.css`, then one file per area. |
| `public/Images/` | Original photographs and films, at the same paths the live site uses. |
| `public/media/` | WebP copies made by `npm run media`. Do not edit these by hand. |

### Add a photograph
1. Put the original under `public/Images/...` (or `media-src/img/`).
2. Run `npm run media`. This writes WebP copies and updates `src/content/media-manifest.json`.
3. Use it with `<Photo src="/Images/..." alt="..." />`.

### Add a field report
Add an entry to `stories` in `src/content/news.ts`, copying the shape of an existing one. It then appears on Latest, in the register, in search and in the home page rack.

## Motion and accessibility
Every animation is skipped when the visitor's device asks for reduced motion. To check that state in development, add `?still` to any URL.

## Deploying
See `REDESIGN.md`, section 4. In short: build, serve `dist/`, and send unknown paths to `index.html`.
