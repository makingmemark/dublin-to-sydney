# Dublin to Sydney

Rebuild of the early-2000s [dublintosydney.com](http://www.dublintosydney.com) site (PHP/Flash backup) as a Next.js App Router content site.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Pattern aligned with the Chonks web stack (App Router / TS / Tailwind), simplified for a static content archive

## Font match

The Flash header (`menu.swf`) logo used a wide techno extended display face.

**Chosen font: Frozdotre-Regular** (Ray Larabie / Typodermic) — Mark-confirmed match (or extremely close). Self-hosted under `public/fonts/frozdotre/` and `src/fonts/` (CC0 / public domain; free for personal use). Used for the logo wordmark and Flash-era header chrome (mailing list label / submit, section titles). Nav + body stay readable with Source Sans 3; mailing-list placeholder uses Special Elite.

## Run locally

```bash
cd ~/Documents/Sites/DublinToSydney
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm start       # serve production build
```

## Pages

| Route | Source |
| --- | --- |
| `/` | `home.php` intro |
| `/route` | `Route/*Route.html` |
| `/diary` + `/diary/[journey]/[slug]` | `Diary/**/*.htm(l)` |
| `/photos` + `/photos/[journey]/[slug]` | `Pictures/**` |
| `/videos` + `/videos/[journey]/[slug]` | `Videos/**` (FLV downloads) |
| `/press` | `Press/press.html` + clippings / MP3s |
| `/messages` | Placeholder for old Flash `Board/` |
| `/contact` | `Contact/Contact.htm` |
| Header mailing list → `POST /api/mailing-list` | `MailList/mailList.php` (local log for now) |

Media lives under `public/media/` (ported from `~/Documents/DublinToSydney/httpdocs`). Structured text/index data is in `content/*.json`.

## Notes / follow-ups

- **Videos** are original `.flv` files — browsers cannot play them inline until converted (e.g. to MP4).
- **Messages** board was Flash + PHP; contact/mailing list cover outreach until a guestbook is added.
- **Mailing list** appends to `data/subscribers.log` locally; wire a real provider before production.
- Vercel/DNS deploy intentionally deferred.
