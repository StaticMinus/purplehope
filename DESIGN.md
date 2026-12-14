# DESIGN.md — Purple Hope

## Thesis
Purple Hope is presented as the women's own savings passbook: a record kept every week and accounted for. Trust comes from the record (dates, numbered reports, ledger rows, real photographs). It avoids the usual charity template: no tearful hero photo, stats bar or icon cards.

## Grounds
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | #f6f4fb | #140a24 | Main page ground, plain (no ruled lines) |
| `--paper-2` | #eee9f8 | #1a0f2f | Alternate sections, takeaway cards |
| `--cover` | #2a0d52 | #0c0517 | Purple cover band: heroes, closing bands, footer (`.on-cover`) |
| `--ink` / `--ink-2` / `--ink-3` | #1c1328 / #4b4160 / #6c6282 | #f2edfb / #c3b7da / #9d90b6 | Text, in steps; all pass 4.5:1 on paper |
| `--violet` | #6b2fd6 | #a988ff | Ink for links, marks and active states |
| `--gold` | #f2b33d | same | The only fill colour; reserved for giving and the primary action |
| `--olive` | #5f7d2f | #9bbb5f | Small accent from the logo's branch |

## Type
- **Schibsted Grotesk** 400–800 for display, headings and body. Display text is at most 6rem with tracking no tighter than −0.04em.
- **Sofia Sans Condensed** caps for passbook field labels (`.label`) and tags.
- **Kalam** for handwritten entries (`.hand`): dates, captions and attributions. Never for body copy.
- Steps: `--t-display`, `--t-h1`, `--t-h2`, `--t-h3`, `--t-lede`, `--t-body` (17px), `--t-small`, `--t-label`.

## Components
- **Photo**: always uses the `/media` WebP copies, with real width and height. Mounted photos (`mounted`) get a white border, a slight tilt and a shadow.
- **Ledger**: figures on soft tiles, label on the left, value on the right.
- **PageHero, SectionHead, CtaBand**: the cover band, a heading with a margin note (shown at ≥1000px only), and the closing band.
- **Register rows** (Latest): number, handwritten date, title, standfirst, meta. On desktop the report's photograph follows the cursor.
- **Report**: reading-progress bar, facts row, sticky contents list (active section shown as a soft pill), takeaways card, numbered sections, a PhotoSet (an odd count opens on one wide frame) and a lightbox.

## Motion (`src/motion/engine.ts`)
Elements opt in with attributes rather than per-component code:
- `data-reveal`: `lines | words | fade | clip | mount | rule | stagger`
- `data-count`, `data-parallax`, `data-draw`, `data-weeks`, `data-hrack`, `data-magnetic`

Easing is `--ease-out` (0.16, 1, 0.3, 1). Each route change plays a purple page-turn wipe.

With `prefers-reduced-motion`, nothing animates. Content renders in its final state, and Lenis smooth scrolling does not start.

## Rules kept
- No eyebrow or kicker text above headings; tags and meta sit below titles.
- No rubber stamps or stamp-style badges (the organisation asked for none).
- No notebook look: no ruled paper, margin lines, dotted leaders or underlined rows, links or menu items. Lists are soft tiles (`src/styles/rows.css`); active states are pills.
- No gradient text, decorative glass, side-stripe borders or emoji icons.
- Gold appears once per view as the action. Violet is for marks, not fills.
- Every fact comes from purplehopenigeria.org; no invented names or totals.
