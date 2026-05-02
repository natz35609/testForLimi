# Background & Color Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the blue-dark theme with a deep-red theme, swap the background image, and change background sizing behavior in `index.html` and `admin.html`.

**Architecture:** All changes are pure CSS within `<style>` blocks in the two HTML files. No JS logic changes. CSS variables in `:root` handle most colors; hardcoded hex values in individual rules are replaced in-place.

**Tech Stack:** Vanilla HTML/CSS, Alpine.js (unchanged)

---

## Files Modified

- `index.html` — `:root` variables + hardcoded colors in `<style>`, background layer rules
- `admin.html` — `:root` variables + hardcoded colors in `<style>`

---

### Task 1: Update `:root` CSS variables in `index.html`

**Files:**
- Modify: `index.html:9-16`

- [ ] **Step 1: Replace the `:root` block**

In `index.html`, replace:
```css
:root{
  --bg:#0b0e14; --card:#121826; --muted:#9db2ce; --ink:#e6edf7; --acc:#a78bfa;
  --card-h:160px;
  --wrap-w:1100px;
  --header-pad-y: 42px;
  --title-nav-gap: 26px;
  --bg-url: url("lamilan.png");
  --bg-blur: 3px;
  --bg-dim : 0.4;
}
```
With:
```css
:root{
  --bg:#0e0606; --card:#1a0909; --muted:#cc9999; --ink:#fce4e4; --acc:#cc3333;
  --card-h:160px;
  --wrap-w:1100px;
  --header-pad-y: 42px;
  --title-nav-gap: 26px;
  --bg-url: url("ca9fa5edebee47bc.png");
  --bg-blur: 3px;
  --bg-dim : 0.4;
}
```

- [ ] **Step 2: Verify in browser**

Open `index.html` in a browser. Page background should be dark red `#0e0606`, cards should be `#1a0909`, accent buttons (nav active, request button) should be `#cc3333`.

---

### Task 2: Update background layer rules in `index.html`

**Files:**
- Modify: `index.html:21-33`

- [ ] **Step 1: Replace `body::before`**

Replace:
```css
body::before{
  content:""; position: fixed; inset: 0;
  background-image: var(--bg-url); background-size: cover; background-position: center;
  filter: blur(var(--bg-blur)) saturate(110%); transform: scale(1.06);
  z-index: -2; pointer-events: none;
}
```
With:
```css
body::before{
  content:""; position: fixed; inset: 0;
  background-image: var(--bg-url); background-size: auto 100%; background-position: center; background-repeat: no-repeat;
  filter: blur(var(--bg-blur)) saturate(110%);
  z-index: -2; pointer-events: none;
}
```

- [ ] **Step 2: Replace `body::after` overlay tint**

Replace:
```css
body::after{
  content:""; position: fixed; inset: 0;
  background:
    radial-gradient(1200px 600px at 50% 20%, rgba(0,0,0,0) 0%, rgba(0,0,0,.35) 70%, rgba(0,0,0,.65) 100%),
    rgba(0,0,0, var(--bg-dim));
  z-index: -1; pointer-events: none;
}
```
With:
```css
body::after{
  content:""; position: fixed; inset: 0;
  background:
    radial-gradient(1200px 600px at 50% 20%, rgba(0,0,0,0) 0%, rgba(0,0,0,.35) 70%, rgba(0,0,0,.65) 100%),
    rgba(20,4,4, var(--bg-dim));
  z-index: -1; pointer-events: none;
}
```

- [ ] **Step 3: Verify in browser**

Background image should be visible, centered, with full height, not cropped horizontally. On narrow windows the image stays centered. Red tint visible in the overlay.

---

### Task 3: Update hardcoded colors in `index.html`

**Files:**
- Modify: `index.html` (lines 35–126)

- [ ] **Step 1: Update `header`**

Replace:
```css
header{position:sticky;top:0;z-index:5;background:linear-gradient(180deg,rgba(11,14,20,.95),rgba(11,14,20,.7));backdrop-filter:saturate(140%) blur(8px);border-bottom:1px solid #1f2a3a}
```
With:
```css
header{position:sticky;top:0;z-index:5;background:linear-gradient(180deg,rgba(14,6,6,.95),rgba(14,6,6,.7));backdrop-filter:saturate(140%) blur(8px);border-bottom:1px solid #600000}
```

- [ ] **Step 2: Update `.request-btn`**

Replace:
```css
.request-btn{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:var(--acc);color:#001812;font-size:16px;font-weight:bold;
  border:none;border-radius:12px;padding:10px 18px;cursor:pointer;text-align:center;
  box-shadow:0 6px 16px rgba(167,139,250,.25);
}
.request-btn small{font-size:12px;font-weight:normal;margin-top:2px;color:#111}
```
With:
```css
.request-btn{
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:var(--acc);color:#fff;font-size:16px;font-weight:bold;
  border:none;border-radius:12px;padding:10px 18px;cursor:pointer;text-align:center;
  box-shadow:0 6px 16px rgba(204,51,51,.25);
}
.request-btn small{font-size:12px;font-weight:normal;margin-top:2px;color:rgba(255,255,255,0.8)}
```

- [ ] **Step 3: Update `nav button`**

Replace:
```css
nav button{background:#0f172a;border:1px solid #253248;color:var(--muted);padding:8px 12px;border-radius:999px;cursor:pointer;font-size:16px}
nav button.active{color:#001812;background:var(--acc);border-color:transparent}
```
With:
```css
nav button{background:#1a0909;border:1px solid #600000;color:var(--muted);padding:8px 12px;border-radius:999px;cursor:pointer;font-size:16px}
nav button.active{color:#fff;background:var(--acc);border-color:transparent}
```

- [ ] **Step 4: Update `.tools input,.tools select` and `.subtools select`**

Replace:
```css
.tools input,.tools select{background:#0f172a;border:1px solid #273347;color:var(--ink);padding:10px 12px;border-radius:10px}
```
With:
```css
.tools input,.tools select{background:#1a0909;border:1px solid #600000;color:var(--ink);padding:10px 12px;border-radius:10px}
```

Replace:
```css
.subtools select{
  padding: 6px 12px; background:#0f172a; border:1px solid #273347; color:var(--ink); border-radius:12px;
}
```
With:
```css
.subtools select{
  padding: 6px 12px; background:#1a0909; border:1px solid #600000; color:var(--ink); border-radius:12px;
}
```

- [ ] **Step 5: Update `.pill`**

Replace:
```css
.pill{display:inline-flex;align-items:center;gap:6px;border:1px solid #24404a;background:#0b2826;color:#cee;padding:6px 10px;border-radius:999px;text-decoration:none}
```
With:
```css
.pill{display:inline-flex;align-items:center;gap:6px;border:1px solid #600000;background:#2a0808;color:#e09090;padding:6px 10px;border-radius:999px;text-decoration:none}
```

- [ ] **Step 6: Update `.card` border**

Replace:
```css
.card{background:var(--card);border:1px solid #1e293b;border-radius:16px;padding:14px;height:var(--card-h);display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:6px}
```
With:
```css
.card{background:var(--card);border:1px solid #3d1515;border-radius:16px;padding:14px;height:var(--card-h);display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:6px}
```

- [ ] **Step 7: Update `.tag` and `.badge`**

Replace:
```css
.tag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid #2a3a55;color:#a0b9d8;margin-right:6px}
```
With:
```css
.tag{display:inline-block;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid #600000;color:#e09090;margin-right:6px}
```

Replace:
```css
.badge{display:inline-block;margin-left:8px;font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid #2a3a55}
```
With:
```css
.badge{display:inline-block;margin-left:8px;font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid #600000}
```

- [ ] **Step 8: Update `.empty`**

Replace:
```css
.empty{opacity:.8;border:1px dashed #2a3b5a;border-radius:14px;padding:20px;text-align:center}
```
With:
```css
.empty{opacity:.8;border:1px dashed #600000;border-radius:14px;padding:20px;text-align:center}
```

- [ ] **Step 9: Update `.pane-left` and artist hover/active**

Replace:
```css
.pane-left{background:var(--card);border:1px solid #1e293b;border-radius:14px;padding:8px;max-height:72vh;overflow:auto}
```
With:
```css
.pane-left{background:var(--card);border:1px solid #3d1515;border-radius:14px;padding:8px;max-height:72vh;overflow:auto}
```

Replace:
```css
.artist-item:hover{background:#0f172a;color:var(--ink)}
.artist-item.active{background:var(--acc);color:#001812}
```
With:
```css
.artist-item:hover{background:#1a0909;color:var(--ink)}
.artist-item.active{background:var(--acc);color:#fff}
```

- [ ] **Step 10: Update `.spinner::before` border**

Replace:
```css
.spinner::before{content:"";width:20px;height:20px;border:2px solid #253248;border-top-color:var(--acc);border-radius:50%;animation:spin .7s linear infinite;flex-shrink:0}
```
With:
```css
.spinner::before{content:"";width:20px;height:20px;border:2px solid #600000;border-top-color:var(--acc);border-radius:50%;animation:spin .7s linear infinite;flex-shrink:0}
```

- [ ] **Step 11: Update `.copy-bar`**

Replace:
```css
.copy-bar{position:absolute;bottom:0;left:0;right:0;background:rgba(30,58,95,0.85);color:#7eb3e0;border:none;border-radius:0 0 16px 16px;padding:6px 0;font-size:12px;cursor:pointer;opacity:0;transition:opacity .2s;letter-spacing:.5px}
```
With:
```css
.copy-bar{position:absolute;bottom:0;left:0;right:0;background:rgba(96,0,0,0.85);color:#f0c0c0;border:none;border-radius:0 0 16px 16px;padding:6px 0;font-size:12px;cursor:pointer;opacity:0;transition:opacity .2s;letter-spacing:.5px}
```

- [ ] **Step 12: Update `.card-picked` animation end frame**

Replace:
```css
100%{border-color:#1e293b;box-shadow:none}
```
With:
```css
100%{border-color:#3d1515;box-shadow:none}
```

- [ ] **Step 13: Commit**

```bash
git add index.html
git commit -m "feat: apply deep-red theme and new background to index.html"
```

---

### Task 4: Update `admin.html`

**Files:**
- Modify: `admin.html`

- [ ] **Step 1: Replace `:root` variables**

Find:
```css
--bg:#0b0e14; --card:#121826; --muted:#9db2ce; --ink:#e6edf7; --acc:#a78bfa;
```
Replace with:
```css
--bg:#0e0606; --card:#1a0909; --muted:#cc9999; --ink:#fce4e4; --acc:#cc3333;
```

- [ ] **Step 2: Replace all `#0f172a` → `#1a0909`**

Replace every occurrence of `#0f172a` with `#1a0909` in `admin.html`.

- [ ] **Step 3: Replace all `#1e293b` → `#3d1515`**

Replace every occurrence of `#1e293b` with `#3d1515` in `admin.html`.

- [ ] **Step 4: Replace all `#253248` → `#600000`**

Replace every occurrence of `#253248` with `#600000` in `admin.html`.

- [ ] **Step 5: Replace all `#273347` → `#600000`**

Replace every occurrence of `#273347` with `#600000` in `admin.html`.

- [ ] **Step 6: Fix active/accent text colors**

Find any `color:#001812` used with `var(--acc)` backgrounds and replace with `color:#fff`.

- [ ] **Step 7: Commit**

```bash
git add admin.html
git commit -m "feat: apply deep-red theme to admin.html"
```

---

### Task 5: Visual verification

- [ ] **Step 1: Open `index.html` in browser and check**

- Page background: dark red (`#0e0606`)
- Background image visible, centered, not cropped — resize window to verify centering
- Header border: dark red line (`#600000`)
- Nav inactive buttons: dark red border, muted pink text
- Nav active button: `#cc3333` background, white text
- Cards: dark red background (`#1a0909`), subtle red border
- "我想點歌" button: `#cc3333` background, white text
- Copy bar on card hover: dark red background

- [ ] **Step 2: Open `admin.html` in browser and check**

- Same color scheme as index
- All inputs, tables, tabs use red-dark borders

- [ ] **Step 3: Final commit if any fixes were needed**

```bash
git add index.html admin.html
git commit -m "fix: color theme visual corrections"
```
