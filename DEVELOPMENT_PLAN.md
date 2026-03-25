# DEVELOPMENT_PLAN.md

Generated: 2026-03-25 | Source: PLAN.md + CLAUDE_TEAM_PROMPT.md + fig000.com/project/ reference

---

## 1. Project Summary

Build a minimalist, portfolio-style website that organizes creative work into numbered, filterable project entries. The aesthetic is clean and editorial — sparse typography, full-width imagery, and smooth interactions. The site is statically buildable, fast, and optimized for iterative content additions.

---

## 2. Reference Analysis (fig000.com/project/)

| Element | Detail |
|---|---|
| Layout | Full-page project grid with numerical indexing (001, 002, ...) |
| Navigation | Header with category filter links; mobile hamburger menu |
| Filtering | Client-side show/hide by category (Fashion, Beauty, Celebrity, Living Things) |
| Project detail | Full-screen modal with prev/next navigation |
| Scroll | Horizontal index list with vertical-to-horizontal scroll conversion |
| Hover | Active state updates index position indicator |
| Loading | AJAX lazy loading with client-side cache |
| Style | Minimal: black on white, geometric accents, 0.3s CSS transitions |

**Design principles to carry forward:** numbered identity system, category filtering, modal detail view, horizontal index scroll, minimalism.

---

## 3. Target User and Use Case

**Primary user:** A creative professional (photographer, designer, art director) who wants a self-hosted portfolio that feels editorial and considered — not a template.

**Use cases:**
- Share work with clients or recruiters via direct URL
- Filter projects by discipline or category
- View a numbered archive of all work in sequence
- Deep-link into individual projects

---

## 4. MVP Scope

Everything needed for a live, usable portfolio site:

- [ ] Static site shell (HTML/CSS/JS or lightweight SSG)
- [ ] Project index page with numerical IDs and thumbnail grid
- [ ] Category filter (client-side, no page reload)
- [ ] Project detail view (full-screen modal or dedicated page)
- [ ] Prev/next navigation within detail view
- [ ] Responsive layout (mobile + desktop)
- [ ] 3–5 placeholder projects with real image slots
- [ ] Minimal header with site name and category nav

---

## 5. Non-MVP Scope

Defer until after MVP is validated:

- CMS or admin UI for content editing
- AJAX lazy loading (overkill until project count > 20)
- Horizontal scroll index (add once project count justifies it)
- Animation polish beyond basic CSS transitions
- Search / text filtering
- Contact form or inquiry flow
- Analytics integration
- Multi-language support

---

## 6. Key Screens / Pages

### A. Index (Home) — `/`
- Full-width header: site name + category nav
- Project grid: numbered cards (001, 002, …) with title and thumbnail
- Active category highlight; inactive projects hidden with CSS
- Hover state: index indicator updates to hovered project number

### B. Project Detail — `/project/[slug]` or modal overlay
- Full-screen image(s) with title, description, credits, metadata
- Prev / Next navigation arrows
- Close / back to index

### C. About (optional, non-MVP) — `/about`
- Single-column text: bio, contact, colophon

---

## 7. Technical Approach

**Stack recommendation:** Vanilla HTML + CSS + minimal JS (no framework needed for MVP). Optionally use 11ty or Astro for templating if project count > 10.

| Concern | Decision |
|---|---|
| Build tool | None (MVP) → 11ty or Astro (if templating needed) |
| Styling | Plain CSS with CSS custom properties for theming |
| JS | Vanilla ES modules — category filter, modal open/close, prev/next |
| Images | Statically hosted; `loading="lazy"` on all `<img>` tags |
| Hosting | Netlify or GitHub Pages (zero-config static deploy) |
| Data | JSON file (`projects.json`) as single source of truth |
| Fonts | System font stack or single variable font (no FOUT risk) |

**Data model (`projects.json` entry):**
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

---

## 8. Execution Phases

### Phase 1 — Shell (Day 1)
- `index.html` with header and empty grid container
- `style.css`: CSS reset, custom properties (colors, type scale, spacing), grid layout
- `projects.json`: 3 placeholder entries
- Static render of project cards from JSON via `fetch()` + JS template

**Exit criteria:** Grid renders locally with placeholder images; no interaction yet.

### Phase 2 — Filter + Index (Day 2)
- Category filter: clicking a category adds `.active` class, hides non-matching cards
- Numerical index: hover updates a fixed position counter element
- Keyboard nav: arrow keys cycle through projects in index order

**Exit criteria:** Filtering and hover index work without page reload.

### Phase 3 — Detail View (Day 3)
- Modal overlay: clicking a card opens full-screen detail
- Image gallery inside modal: prev/next with keyboard support (←/→, Escape to close)
- URL hash update on open (`#001`) for shareability

**Exit criteria:** Full project detail navigable; browser back button closes modal.

### Phase 4 — Polish + Deploy (Day 4)
- CSS transitions: 0.3s ease on filter show/hide, modal open/close
- Mobile layout: hamburger menu, single-column grid, touch-friendly modal
- Accessibility: focus trap in modal, ARIA labels, `prefers-reduced-motion` respect
- Deploy to Netlify; confirm production build

**Exit criteria:** Site live on public URL; passes basic a11y audit.

### Phase 5 — Content (Ongoing)
- Replace placeholders with real projects in `projects.json`
- Add/update images
- Tune typography and spacing to match actual content density

---

## 9. Open Questions

1. **Content count at launch:** How many projects will be live on day one? This affects whether lazy loading or pagination is needed.
2. **Project detail format:** Single hero image per project, or multi-image gallery? Determines modal complexity.
3. **Domain and hosting:** Custom domain already owned? Affects deploy target choice.
4. **Categories:** What categories are needed? Fig000 uses Fashion / Beauty / Celebrity / Living Things — what's the equivalent here?
5. **SSG vs. vanilla:** Is there a preference for a build system, or is plain HTML acceptable for MVP?
6. **Fonts:** Any specific typeface in mind, or default to system stack?
7. **About/contact:** Is a contact page in scope for the first public launch?

---

## 10. Recommended Next Action

**Do this first:**

1. Create `projects.json` with 3–5 real or placeholder entries using the schema above.
2. Build `index.html` + `style.css` rendering a static grid from that JSON.
3. Confirm the visual direction looks right before adding any interaction.

Once the static shell is approved visually, Phase 2 (filter + index) takes less than a day and unblocks the rest. Start there, not with the modal — the grid is the core experience.
