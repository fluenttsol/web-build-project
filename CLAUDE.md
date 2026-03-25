# CLAUDE.md — web-build-project

Minimalist portfolio website inspired by [fig000.com/project/](https://fig000.com/project/). Numbered project entries, category filtering, modal detail view. Editorial aesthetic: sparse typography, full-width imagery, black-on-white.

## Stack (decided — don't deviate without asking)

- **Vanilla HTML + CSS + JS** for MVP. No framework, no build tool.
- **11ty or Astro** only if project count exceeds ~10 and templating becomes painful.
- **Plain CSS** with custom properties for theming. No CSS-in-JS, no Tailwind.
- **ES modules** for JS (filter, modal, prev/next). No bundler needed.
- **`projects.json`** is the single source of truth for all project data.
- **Netlify or GitHub Pages** for deploy (zero-config static).

## File structure (target)

```
index.html          # Project index grid
style.css           # All styles
main.js             # Category filter, modal, keyboard nav
projects.json       # Project data (see schema below)
images/             # Project images (static)
```

## Data model (`projects.json` entry)

```json
{
  "id": "001",
  "slug": "project-title",
  "title": "Project Title",
  "category": "fashion",
  "year": 2025,
  "images": ["cover.jpg", "detail-1.jpg"],
  "credits": "Photography: Name",
  "description": "Short description."
}
```

## Execution phases (see DEVELOPMENT_PLAN.md for full detail)

| Phase | Focus | Status |
|-------|-------|--------|
| 1 | Shell: index.html + style.css + projects.json render | Not started |
| 2 | Filter + hover index counter | Not started |
| 3 | Modal detail view + URL hash | Not started |
| 4 | Polish + mobile + deploy | Not started |
| 5 | Real content (ongoing) | Not started |

**Start with Phase 1.** Build the static grid first, confirm visual direction, then add interaction.

## Key decisions already made

- Category filter is client-side CSS show/hide (no server, no page reload).
- Project detail is a modal overlay with URL hash (`#001`) for shareability.
- `loading="lazy"` on all `<img>` tags.
- System font stack or single variable font (avoid FOUT).
- Keyboard nav: arrow keys cycle projects; Escape closes modal.

## Open questions (answer these before building Phase 3+)

1. How many projects at launch? (affects whether lazy loading is needed)
2. Single hero image per project, or multi-image gallery?
3. What categories are needed? (fig000 uses Fashion/Beauty/Celebrity/Living Things)
4. Custom domain already owned?
5. Any specific typeface in mind?
6. Is an About/contact page in scope for first public launch?

## What NOT to do

- Don't add a framework, bundler, or package.json until truly needed.
- Don't implement AJAX lazy loading until project count > 20.
- Don't add horizontal scroll index until project count justifies it.
- Don't build a CMS or admin UI (out of MVP scope).
- Don't commit real client images without confirming asset handling.
