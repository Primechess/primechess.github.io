# Primechess Weekly 3-PDF Rotation & GitHub Pages Guide

This static site is configured for **GitHub Pages** (`base: './'` in `vite.config.ts`) and runs a **Weekly 3-Pack Rotating Vault**: exactly **3 active $3 PDF guides** are displayed at any time. Every week your automation agent publishes 1 new PDF and removes the oldest one.

## Weekly rotation steps (for your automation agent)

1. **Prepare the checkout / preview file**:
   - For paid PDFs, deliver the file via **Gumroad**, **Lemon Squeezy**, or **Stripe Payment Links** and put the live HTTPS link in `buyUrl` (never commit paid PDFs into a public GitHub Pages repo).
   - For optional free preview PDFs, commit the new file into `public/pdfs/<slug>.pdf` and delete the retired oldest file from `public/pdfs/`.

2. **Rotate `public/data/packs.json` (FIFO — keep 3 newest)**:
   - Insert the new weekly pack object at index `0` of `packs` with today's ISO date in `updatedAt` (e.g. `"2026-12-26"`).
   - Remove the oldest (4th) object from the end of `packs` so `packs.length === 3`.
   - Update top-level `"updatedAt"` to match the drop date.
   - *(Safety net: `parsePacksManifest()` in the frontend also sorts by `updatedAt` descending and caps output to the 3 newest items automatically.)*

```json
{
  "id": "unique-pack-slug",
  "title": "Short Title of the PDF Guide",
  "subtitle": "One crisp sentence explaining what readers learn.",
  "category": "traps",
  "priceUsd": 3,
  "pages": 14,
  "linesCount": 8,
  "level": "800–1600 Elo",
  "status": "available",
  "updatedAt": "2026-12-26",
  "fen": "r1bqk2r/ppp2ppp/2p5/2b3B1/4n3/3P4/PPP2PPP/RN1QKB1R",
  "flipped": true,
  "highlightSquares": ["e4", "g5"],
  "arrow": { "from": "f6", "to": "e4", "tone": "brilliant" },
  "badge": { "square": "e4", "annotation": "brilliant" },
  "keyMove": "6... Nxe4!!",
  "keyTakeaway": "One concise insight shown in the preview panel.",
  "includes": [
    "Key opening line summary",
    "Forced tactical refutations",
    "Printable move checklist"
  ],
  "sourceShortTitle": "Title of the YouTube Short",
  "pdfPath": "./pdfs/unique-pack-slug.pdf",
  "buyUrl": "https://buy.stripe.com/YOUR_REAL_LINK"
}
```

### Valid field values
- `category`: `"traps"` | `"openings"` | `"what-ifs"` | `"tactics"`
- `status`: `"available"` | `"coming_soon"`
- `arrow.tone`: `"brilliant"` | `"blunder"` | `"accent"`
- `badge.annotation`: `"brilliant"` (`!!`) | `"blunder"` (`??`) | `"mate"` (`#`) | `"check"` (`+`) | `"best"` (`!`)

3. **Commit & push to `main`** (`git add . && git commit -m "Weekly PDF drop" && git push`). GitHub Actions rebuilds `dist/` and deploys automatically.
