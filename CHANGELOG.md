# Changelog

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
