# Purple Hope website redesign

Branch `redesign/source-rebuild`, 14 December 2026.

## 1. Audit of the site before this branch

All content, facts, photographs and films were checked against the live site, purplehopenigeria.org, page by page.

| Area | What we found |
| --- | --- |
| Source | The repo held only a compiled build (`index.html` plus hashed `assets/`). There was no editable source, so every change meant rebuilding somewhere else. |
| Weight | One 700 KB JavaScript bundle loaded every page. A 247 KB PNG logo was used at header size. |
| Pages | Every route served the same 2 KB shell. Titles and descriptions did not change per page. |
| Look | A generic charity template: full-bleed hero photo, a stats bar, icon cards, Fraunces and Inter. Nothing set it apart from thousands of NGO sites. |
| Motion | Almost none, and no handling of `prefers-reduced-motion`. |
| Content | Most copy was strong and factual. Placeholders were showing in public: empty video slots and "portraits are placeholders" on Leadership. |
| Latest | Reports were a plain card grid with no navigation inside long reports and no route back into the work. |
| Giving | The main action, Donate, competed with several other buttons of equal weight. |

## 2. What changed

### Foundation
- Rebuilt as editable source: Vite 7, React 19, TypeScript and React Router. Each page loads its own code; the home page loads first.
- Main bundle is 97 KB gzipped, down from about 700 KB raw for the old single bundle. The Nigeria map outlines (80 KB) load only on pages that show the map.
- Every photograph is re-encoded to WebP at two sizes (`npm run media`), with real width and height, so pages do not jump while images load. Measured layout shift is 0 on every page tested at 375 px and 1280 px.
- Each page now has its own title and description.
- Fonts are self-hosted: Schibsted Grotesk for headlines and text, Sofia Sans Condensed for labels and tags, Kalam for handwritten notes.
- Light theme by default, with a dark theme switch. The choice is saved on the visitor's device.

### Design direction: the savings passbook
Purple Hope is presented as the members' own passbook: a record kept every week and accounted for. That shows up as:
- Plain lilac paper, and a deep purple cover band for the hero, closing and footer sections.
- Gold reserved for giving, olive as a small accent taken from the logo.
- Photographs mounted like passbook photos.
- No rubber stamps anywhere: the organisation asked for them to be removed.
- No notebook look either: ruled lines, the margin line, dotted leaders and underlines under rows, links and menu items were all removed at the organisation's request. Lists sit on soft tiles and active menu items show as pills.
- Ledger rows for figures, and handwritten notes for dates and attributions.

### Motion on every page
Built with GSAP, ScrollTrigger and SplitText, plus Lenis smooth scrolling, at the same level as the XE Intel site:
- A page-turn wipe on every route change.
- Headlines reveal line by line, and photographs unclip or settle into their mounts.
- Figures count up, the 52-week row fills in, and the approach line draws itself.
- Field reports slide past in a pinned horizontal rack on wide screens.

Under `prefers-reduced-motion`, none of this runs. Content shows in its final state, figures show their totals, and smooth scrolling is off. To preview that state in development, add `?still` to any URL.

### Latest (news and field reports)
- **Latest page**, laid out as a register:
  - A cover masthead with totals taken from the reports themselves: reports filed, field films, photographs, latest entry.
  - The newest report pinned half over the cover as a mounted photograph.
  - A numbered index of every report with category filters. On desktop, the report's photograph follows the cursor; on phones each row shows a thumbnail.
  - "Films from the field": all three real films, laid out so they stand the same height.
- **Each report:**
  - A reading-progress bar.
  - A cover with the report number, and a facts row (date, reading time, photographs, film).
  - An overlapping lead photograph with a caption.
  - A sticky "In this report" contents list that tracks the section being read.
  - Key takeaways in a soft card, then the field film.
  - Numbered sections whose photographs open in a lightbox.
  - A sign-off line, a copy-link button, a full-width "Next report" feature, more reports from the register, and a donate prompt.

### Giving and contact
- Donate is the one gold action site-wide. The donate page offers preset amounts with "what this pays for", a custom amount, and a bank-details request that opens the visitor's email app. The bank card stays marked "Pending confirmation" until the organisation publishes its account.
- Contact and Volunteer forms check their fields, then open the visitor's email app with the message filled in. No data passes through a third party.

### Accessibility
- Text contrast is at least 4.5:1 in both themes (3:1 for large display text), checked on rendered pages.
- Pages have landmarks and skip-to-content, and every interactive element shows a visible focus state.
- The lightbox works from the keyboard and keeps focus inside while open. Filters announce how many results are shown.
- On phones the header keeps Donate visible; search and the theme switch move into the menu.

## 3. Copy changed on purpose
- Leadership: "Names are published here once the official leadership directory is released." (The live site says portraits are placeholders.)
- Videos: the empty placeholder slots are replaced by the three real films; the lede is "Field films from the chapters, the Young Scholars and partner visits."
- The home page video feature drops its placeholder lede, and the hero kicker is removed.
- New section headings: "Get to know Purple Hope.", "What it looks like when it's real.", "Moments from the chapters.", "Running in the chapters", "Meet the scholars", "About the programme", "Documents we publish", "The register", "Films from the field", "Help fund the next report."
- **For the organisation to review:** the Terms page keeps the live wording about "imagery placeholders". Please confirm or update it.

## 4. Deploying
1. `npm ci`, then `npm run build`. The site is the `dist/` folder.
2. Serve `dist/` with a single-page fallback: unknown paths return `index.html`.
   - **Apache:** the `.htaccess` in `public/` is copied into `dist/` and already does this.
   - **nginx:** use `try_files $uri $uri/ /index.html;`. Also remove any old static `/latest/` folder on the server, or it will shadow the new Latest page.
   - **Vercel or Netlify:** they detect Vite automatically. Add an SPA rewrite to `/index.html` if the host asks for one.
3. The repo no longer contains a pre-built site. Whatever serves the site must run the build, or `dist/` must be uploaded.
