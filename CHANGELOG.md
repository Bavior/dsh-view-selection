# Changelog

## Unreleased — 2027-01-01

- **Visible name**: the page title, sidebar entry and locale metadata now read
  「设计风格 / Design Style」 instead of 「设计风格挑选器 / Design Style Picker」.
  The package name, route and panel identifiers are unchanged.
- **Layout polish**: search, category chips and the three tag filter groups now
  share one bordered filter panel; every filter row has a fixed-width label and
  wraps onto new lines instead of using horizontal scrollbars. The filtered
  result count is shown as a subtle pill; cards and group spacing were tightened
  slightly.

## 1.2.0 — 2027-01-01

- S3: **Chinese summaries, tags and tag filters**.
  - Add `catalog.zh.json` (134 entries keyed by slug): a ≤40-character Chinese
    summary, `mood` and `scene` tag arrays, `theme` (`light` / `dark` / `both`)
    and a primary-color label, with shared `themes` / `moods` / `scenes` lists.
  - Add the read-only Host route `/design-style-picker/catalog-zh` (auth required,
    GET/HEAD, JSON, slug-agnostic; 404 when the catalog file is missing) and ship
    `catalog.zh.json` in the package `files`.
  - Chinese UI: tag bar with three groups (明暗 / 气质 / 场景), tag chips combine
    with the category and search filters; style cards show the Chinese summary
    plus mood/scene tags (original English description kept in the tooltip);
    search also matches Chinese summaries, tags, the primary-color label and the
    theme label.
  - Detail panel in the zh UI: Chinese summary, tag chips (明暗 / 气质 / 场景 /
    主色) and the original English description under 「英文原文」. Compare columns
    show the Chinese summary in the zh UI. English UI is unchanged.
  - Update locale descriptions, README / README.zh, and add S3 host route and
    render tests (catalog integrity, tag filters, AND-combination, Chinese search,
    localized detail/compare, English regression).
- S2: **side-by-side compare view** for up to two styles.
  - Compare tray at the bottom holds two slots (remove button on each; an empty
    slot and a "pick one more style" hint while only one style is selected).
  - Every style card gets a `+` compare toggle (visible on hover/focus, always
    visible on touch devices); the detail panel gets a **加入对比 / Compare**
    toggle. Adding a third style is refused with a toast; the selection persists
    across search and category changes.
  - **开始对比 / Compare** opens a two-column view in the right panel: preview,
    name, category badge, description and a color palette parsed from the style's
    `DESIGN.md` (reusing the existing `/design-style-picker/content` and
    `/preview` routes; no new endpoint). Actions: swap, replace (then click a
    card, `Esc` cancels), remove, clear, back to details.
  - Removing one style while in the compare view falls back to the remaining
    style's detail; clearing from the tray keeps the current single-style detail.
  - Responsive: columns stack below 520px, cards keep their S1 detail actions and
    the page remains keyboard operable with `aria-pressed` / `aria-label` states.
- Documentation: record compatibility with the latest DSH `0.4.0-rc.2`
  (DSH NEXT 2.0.32-next). `engines.dsh` is unchanged
  (`^0.3.0-rc.3 || ^0.4.0-rc.1`), which already covers `0.4.0-rc.2` and later
  0.4.x stable releases. No runtime code changed.

## 1.1.0 — 2027-01-01

- Bundle all 134 upstream `DESIGN.md` files under `design-md/<slug>/DESIGN.md`
  (verbatim copies, 4,075,316 bytes) next to the existing `previews/`.
- Add the Host route `/design-style-picker/content?slug=<slug>` (auth required,
  GET/HEAD, slug validated, `text/markdown; charset=utf-8`).
- Detail panel: add **Copy DESIGN.md** and **Copy AI prompt** (primary) buttons;
  copy actions show toasts and, when clipboard access is blocked, open a
  manual-copy dialog with the full text selected.
- Download now reads the bundled content through the local route and no longer
  depends on `raw.githubusercontent.com`; an older Host half without the content
  route falls back to the upstream raw file.
- Update locale descriptions, README/README.zh, DETAIL docs and `files` in
  `package.json`; add S1 host and render tests.

## 1.0.2 — 2026-12-29

- Lower the DSH 0.4 prerelease floor from `0.4.0-rc.2` to `0.4.0-rc.1`:
  `engines.dsh` is now `^0.3.0-rc.3 || ^0.4.0-rc.1`. The Design Style Picker
  is confirmed working on DSH 0.4.0-rc.1, so the narrower range was rejecting
  a version that already runs the plugin. Existing DSH 0.3.0-rc.3 support is
  retained. No runtime code changed.

## 1.0.1 — 2026-12-29

- Widen `engines.dsh` to `^0.3.0-rc.3 || ^0.4.0-rc.2` so the bundle installs on
  DSH 0.4.0-rc.2 as well. No breaking change from 0.3.0-rc.3 to 0.4.0-rc.2 in
  the official upgrade guides touches the APIs this plugin uses (Client slot
  registration, locale dictionary, Host webServer route, module loader).
  Verified on DSH 0.3.0-rc.3; 0.4 install/runtime was not yet exercised on a
  real 0.4 instance.

## 1.0.0 — 2026-12-29

First public release as `dsh-view-selection`.

- Adds a "Design Style Picker" page to the DSH sidebar (palette icon).
- Embeds all 134 styles in 12 categories from
  `VoltAgent/awesome-design-md` (MIT) for instant filtering.
- Live search by name, slug, description or category.
- Detail panel with a generated SVG preview for each style, served locally by a
  Host route (`/design-style-picker/preview`, auth required, slug validated).
- "Copy link" and "Download DESIGN.md" actions for the upstream raw file.
- No local "current style" state; no project files are read or written.
- Public packaging: repository metadata, `engines.dsh`, MIT license, third-party
  notices, and a raster storefront icon.
