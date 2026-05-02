# Background & Color Redesign

## Summary

Replace the existing blue-dark theme with a deep-red theme, swap the background image, and change the background sizing behavior on narrow viewports.

## Color Palette Changes

| CSS Variable | Old Value | New Value | Role |
|---|---|---|---|
| `--bg` | `#0b0e14` | `#0e0606` | Page background |
| `--card` | `#121826` | `#1a0909` | Card background |
| `--acc` | `#a78bfa` | `#cc3333` | Accent / active button |
| `--muted` | `#9db2ce` | `#cc9999` | Secondary text |
| `--ink` | `#e6edf7` | `#fce4e4` | Primary text |
| `--bg-url` | `url("lamilan.png")` | `url("ca9fa5edebee47bc.png")` | Background image |

Borders and subtle backgrounds that previously used blue-dark tones (`#1e293b`, `#0f172a`, `#253248`, `#273347`, etc.) are replaced with red-dark equivalents (`#3d1515`, `#1a0909`, `#600000`, `#2a1010`).

`#600000` is used as the dark anchor: card borders, inactive nav borders, input borders, tag borders.

`#cc3333` is used as the bright accent: active nav button background, request button background, links.

## Background Image Behavior

- **Old:** `background-size: cover` — image always fills and crops to viewport
- **New:** `background-size: auto 100%` — image scales to full viewport height, centered horizontally, no horizontal cropping. On wide screens the image fills naturally; on narrow screens it remains centered without distortion.
- `background-position: center` remains unchanged
- `background-repeat: no-repeat`
- `filter: blur(3px) saturate(110%)` unchanged
- `transform: scale(1.06)` removed (not needed with `auto 100%`)

## Header

Background gradient changes from blue-black to red-black:
- `rgba(11,14,20,...)` → `rgba(14,6,6,...)`
- `border-bottom` color: `#1f2a3a` → `#600000`

## Components Affected

- `body::before` — background image layer
- `body::after` — overlay (dim color tinted red)
- `header` — gradient and border
- `nav button` — inactive: border/bg red-dark; active: `#cc3333`
- `.card` — background and border
- `.tools input`, `.tools select` — background and border
- `.tag` — border color
- `.pill` — background and border
- `.request-btn` — background `#cc3333`, shadow red-tinted

## Files to Change

- `index.html` — all CSS variables and inline color values in `<style>`
- `admin.html` — confirmed uses same color values (`#0b0e14`, `#a78bfa`), apply same changes
