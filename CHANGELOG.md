# Changelog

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
