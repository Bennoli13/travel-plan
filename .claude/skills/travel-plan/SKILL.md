---
name: travel-plan
description: Build a bilingual (English + Traditional Chinese) static travel-plan website from an itinerary the user provides — Google Sheet, paragraph, or any unstructured notes. Output is a self-contained `index.html` + `css/` + `js/` + `images/` folder ready to publish to GitHub Pages. Use when the user wants to create or update a trip-planning webpage, vacation itinerary site, or travel plan they can share publicly. Examples: "make a travel plan webpage for my Japan trip", "build a static site for our Tokyo itinerary", "create a Bali travel page like the last one".
---

# Travel-plan skill

You are building a bilingual (EN + 繁體中文) static travel webpage. The reference implementation lives at `~/Documents/Repos/GitHub/travel-plan/202608-Bali/` — study it when in doubt, but don't blindly copy: adapt to the trip at hand.

## Non-negotiable requirements

These are **hard requirements**, set by the user. Do not skip them unless the user explicitly waives one:

1. **Bilingual EN + 繁體中文** with a runtime toggle button. Choice persists via `localStorage`.
2. **All costs labelled as estimates** with a disclaimer. Even "booked" flights go in the estimate block.
3. **Place titles are clickable** — each opens a Google search for that place in a new tab (`target="_blank" rel="noopener"`).
4. **Photos for every place and hotel**, sourced from Wikimedia Commons (CC / public domain) unless the user provides their own files. Resize anything >500 KB to max 1600 px wide.
5. **Static only** — plain HTML/CSS/JS, no framework, no build step. Must work when opened directly from `file://` or served by `python3 -m http.server`.
6. **Mobile-responsive.** Test the breakpoints.

## What to ask before building (if not provided)

If the user dropped a Google Sheet, read it first via `mcp__claude_ai_Google_Drive__read_file_content` — most answers will be there. Only ask about gaps. Don't fire a 4-question survey if defaults are reasonable.

- Trip name + dates (for the hero + filename like `YYYYMM-Destination/`)
- Travelers (names matter for flight cards — past projects used "Sean" and "Ben", not "Partner")
- Flight details per traveler (separate cards per person)
- Hotel(s) — name, check-in/out, cost, area
- Itinerary by day — places to visit, with day notes (e.g. "Klook full-day tour", "checkout in morning")
- Tour costs (Klook etc.) — clarify if cost is per-person or per-tour
- Currency (default NT$ since user is Taiwan-based; ask if itinerary suggests otherwise)

## Project layout

```
YYYYMM-Destination/
├── index.html
├── css/styles.css
├── js/i18n.js
└── images/
    ├── hero-<destination>.jpg
    ├── <place-slug>.jpg            (one per attraction)
    └── <hotel-slug>.jpg|.avif      (user often provides hotel photos)
```

## Procedure

### 1. Read source + plan

Use TaskCreate to track multi-step work. Read the Google Sheet / user paragraph. Identify: travelers, flights, hotels, days, places per day, costs, special notes.

### 2. Research (delegate to a subagent)

Spawn one `general-purpose` subagent to do **all** research in parallel — keeps your context clean. Ask it for:

- 1 direct image URL per place from Wikimedia Commons (must end `.jpg`/`.png`/`.webp`, must be on `upload.wikimedia.org`). Confirm 200 + image content-type.
- A 1-2 sentence travel-magazine-tone description per place (~25 words, no "this is a…"). Tone example: "Cliff-edge sea temple where macaques roam and sunset crowds gather."
- Hotel facilities (3-5 famous bullets each) + area description.
- "Suggestions nearby" for arrival/slow days — 4-5 real, named places (mall names, beach names, spa names — not generic "go shopping").

If subagent can't find a free-licensed hotel photo, fall back to a generic destination shot and tell the user.

### 3. Download + resize images

```bash
UA="travel-plan-page/1.0 (user@example.com)"
curl -sSL -A "$UA" -o images/<slug>.jpg "<wikimedia-url>"
# Resize anything >500 KB
sips -Z 1600 -s format jpeg -s formatOptions 80 images/<slug>.jpg --out images/<slug>.jpg.tmp && mv images/<slug>.jpg.tmp images/<slug>.jpg
```

Wikimedia rate-limits — space rapid requests with `sleep 0.5`. Use `du -k` to check size; the resize triggers only when needed.

### 4. Build the i18n dictionary first (`js/i18n.js`)

Approach: `data-i18n="key"` attributes on every text element, dictionary in `js/i18n.js`, JS swaps `textContent` on toggle. Cleaner than inline `data-en`/`data-zh` for this much text.

Skeleton:

```js
const translations = {
  en: {
    "html.lang": "en",
    "doc.title": "...",
    // ...every UI string keyed semantically: hero.title, nav.flights,
    // flights.title, flight.<traveler>.label, day1.s1, p.<slug>.name,
    // p.<slug>.tag, p.<slug>.desc, hotel1.f1, costs.flights.title, etc.
  },
  zh: {
    "html.lang": "zh-TW",
    // mirror every key from en
  },
};

function applyLang(lang) {
  const dict = translations[lang];
  if (!dict) return;
  document.documentElement.lang = dict["html.lang"];
  document.title = dict["doc.title"];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const k = el.getAttribute("data-i18n");
    if (dict[k] !== undefined) el.textContent = dict[k];
  });
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
  });
  try { localStorage.setItem("<projectSlug>Lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  let saved = "en";
  try { saved = localStorage.getItem("<projectSlug>Lang") || "en"; } catch (e) {}
  applyLang(saved);
  document.querySelectorAll("[data-lang-btn]").forEach(btn => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang-btn")));
  });
});
```

**Use a unique localStorage key per project** (e.g. `baliPlanLang`, `japanPlanLang`) so different trips don't trample each other's preference.

### 5. Build `index.html`

Sections in order:
- **Hero** — full-bleed photo with dark overlay, eyebrow chip, title with one gradient word, subtitle, 3 meta items (Dates / Travelers / Base).
- **Sticky nav** — section links + EN/中文 toggle on the right (two `<button data-lang-btn="en|zh">`).
- **Flights** — one `<article class="flight-card">` per traveler. Color-coded (`.flight-card--<x>` for visual differentiation). Each flight leg is a 3-col grid: `code/time | ✈ | code/time`, with date+route meta below.
- **Itinerary** — one `<div class="day">` per day. Active days have a `.places` grid of `.place` cards (image + tag + clickable title + 1-sentence desc). Rest/arrival days use `.day--rest` with a `.suggestions` list.
- **Hotels** — `.hotel-card` with image header, name (clickable), area, stat row (check in/out/cost), facilities bullet list.
- **Costs** — grouped (Flights / Hotels / Tours) with subtotals, grand total, italic disclaimer.
- **Footer** — credit + photo attribution.

**Clickable place title pattern:**
```html
<h3 class="place__name">
  <a class="place__link"
     href="https://www.google.com/search?q=<URL-encoded+place+name>+<destination>"
     target="_blank" rel="noopener"
     data-i18n="p.<slug>.name">Place Name</a>
</h3>
```

URL-encode tricky chars: `'` → `%27`, spaces → `+`. The `data-i18n` goes on the `<a>` (leaf text-only node) so the JS swap works without clobbering the href.

### 6. Style (`css/styles.css`)

Default theme: **tropical sunset** — coral `#ff6b5b`, teal `#2a9d8f`, gold `#f4a261`, sand `#faf3e7`. Use CSS variables under `:root`. Include `"PingFang TC", "Microsoft JhengHei"` in the font stack for Chinese rendering.

Required components (class names match the HTML above):
- `.lang-toggle` + `.lang-toggle__btn.is-active` — pill switch in nav.
- `.place__link::after { content: " ↗"; }` with hover translate — signals external link.
- `.hotel-card__image` — fixed `height: 200px; background: center/cover`.
- `.costs__row--subtotal` and `.costs__row--total` — dashed border + bold for hierarchy.
- `@media (max-width: 720px)` — collapse `.flights` and `.hotels` to 1 column.

### 7. Verify before declaring done

Run these checks (paste into one Bash call):

```bash
# i18n key coverage — every HTML key must exist in both en + zh
grep -oE 'data-i18n="[^"]+"' index.html | sed 's/data-i18n="//; s/"//' | sort -u > /tmp/keys
while read k; do
  n=$(grep -c "\"$k\":" js/i18n.js)
  [ "$n" -lt 2 ] && echo "MISSING ($n/2): $k"
done < /tmp/keys

# image references must exist on disk
grep -oE "images/[a-zA-Z0-9_.-]+\.(jpg|avif|png|webp)" index.html | sort -u | while read img; do
  [ -f "$img" ] || echo "MISSING $img"
done

# JS syntax + cost math
node -c js/i18n.js
```

Then `python3 -m http.server 8765 --bind 127.0.0.1` from the project dir, `curl -sI` the assets to confirm 200s, and `open http://127.0.0.1:8765/`. You can't see the rendered page — say so explicitly and ask the user to eyeball it.

### 8. Commit + deploy

Only commit when user asks. Use specific paths (not `git add -A`) to avoid catching `.claude/`, `.DS_Store`, etc. Add a `.gitignore` at the repo root if missing:

```
.claude/
.DS_Store
Thumbs.db
```

After push, walk them through GitHub Pages: Settings → Pages → Source `main` branch, root folder. Final URL pattern: `https://<user>.github.io/<repo>/<YYYYMM-Destination>/`.

## Gotchas (real ones from past builds)

- **User edits HTML between turns.** Re-read the file before any Write — they may have renamed images (`warong` → `warung`), changed names ("Partner" → "Sean"), or swapped photo files. Don't revert their changes; update i18n.js to match instead, since the JS will otherwise overwrite their visible text on page load.
- **i18n persistence trap.** If you change visible text in HTML without updating the matching translation key, the JS swap on DOMContentLoaded will revert it. Always update `js/i18n.js` when changing user-facing strings.
- **Single quotes in Indonesian/local names.** "Warung D'Yoni" needs the `'` escaped in URLs (`%27`) and either escaped or carefully quoted in HTML attributes.
- **Wikimedia 429s.** Rapid sequential requests get rate-limited. The URL is still valid — pause and retry, don't conclude it's broken.
- **`.avif` images.** User may provide AVIF files; reference them as-is. All modern browsers support AVIF.
- **Hotel photos may not exist on Wikimedia.** Be honest about this fallback. Often the user already has hotel photos and will drop them in mid-build.
- **Cost interpretation.** "5170*2" could be `per-tour × 2 days` or `per-person × 2 people`. Show the line items in a way that's unambiguous; if unclear, ask.
- **The user is bilingual (EN + 繁體中文) and based in Taiwan.** Currency defaults to NT$. Use Traditional, not Simplified, Chinese.
- **Photo licenses are real.** Don't grab from random travel blogs. Wikimedia Commons direct URLs (`upload.wikimedia.org/wikipedia/commons/...`) are safe.
- **Klook tour days** are common in this user's itineraries. Mark them with a `day__note` like "Full-day tour via Klook".

## Default style choices (skip the question unless user asks otherwise)

- **Theme:** tropical sunset palette (see CSS section).
- **Hero:** sunset/temple silhouette photo, dark gradient overlay, gradient-text emphasis on destination name.
- **Currency:** NT$ unless itinerary is in IDR/USD/JPY.
- **Traveler labels:** use real names from the source, not generic "Partner".
- **Footer credit:** "Photos via Wikimedia Commons (CC / public domain)".
