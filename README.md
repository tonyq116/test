# Raman Trips App

File-based itinerary publishing app built with Next.js.

## What this app includes

- Public home page listing published trips from `data/trips/*.json`
- Dedicated trip page at `/trips/[slug]`
- Template defaults from `data/templates/*.json`
- Rendered merged JSON output at `data/trips-rendered/*.rendered.json`
- Admin login at `/admin`
- Admin trip JSON create/update (paste or upload JSON file)
- Admin media upload (single or bulk) to `public/media/trips/<slug>/`
- No database

## Environment setup

Copy `.env.example` to `.env.local` and fill values.

Required:

- `ADMIN_USERNAME`
- `ADMIN_PASSWORD_HASH` (format: `salt:hash`)
- `ADMIN_SESSION_SECRET`

Optional (dev fallback only):

- `ADMIN_PASSWORD`

## Generate `ADMIN_PASSWORD_HASH`

Run:

```bash
node -e "const c=require('crypto'); const p='change-me'; const s=c.randomBytes(16).toString('hex'); const h=c.pbkdf2Sync(p,s,120000,32,'sha256').toString('hex'); console.log(`${s}:${h}`)"
```

Use the output in `ADMIN_PASSWORD_HASH`.

## Run locally

```bash
npm install
npm run dev
```

Open:

- `http://localhost:3000`
- `http://localhost:3000/admin`

## Trip JSON minimum contract

Trip JSON must include:

- `type: "trip"`
- `slug`
- `title`
- `itineraryDays` array

Example trip file already included:

- `data/trips/ladakh-ultimate-road-trip.json`

## Deployment notes (Hostinger Node hosting)

- Deploy project as a Node app
- Set environment variables in hosting panel
- Ensure app has write access to:
  - `data/trips`
  - `data/trips-rendered`
  - `public/media/trips`

