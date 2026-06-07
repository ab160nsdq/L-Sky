# Skywake Labs — Waitlist Landing Page

A Next.js 15 (App Router) app, ready to deploy on Vercel with a Neon Postgres
database. Built for the "Final Boss" deployment assignment.

What's already done for you (Stages 1, 3, and all Stage-4 code):
- Clean Next.js app, git-initialized with a detailed commit on `main`.
- A second branch, `feature/sunset-theme`, with a visible background change —
  this is what produces your Vercel **preview** deployment.
- The full Stage-4 landing page: headline, email signup form, and a live
  waitlist counter wired to Neon Postgres.

What only YOU can do (account steps) — instructions below.

---

## Run it locally (optional)

```bash
npm install
npm run dev          # http://localhost:3000
```

Without a database it still runs; the counter just shows the baseline (127).

---

## Stage 1 → push to GitHub

1. Create a new EMPTY repo at https://github.com/new (no README/license).
   Copy its URL, e.g. `https://github.com/<you>/skywake-labs.git`.
2. From this folder:

```bash
git remote add origin https://github.com/<you>/skywake-labs.git
git push -u origin main
git push origin feature/sunset-theme
```

Refresh GitHub — you should see both branches.

## Stage 2 → deploy on Vercel

1. Go to https://vercel.com → Sign Up → **Continue with GitHub**.
2. **Add New… → Project**, import your `skywake-labs` repo.
3. Leave the framework preset as **Next.js** (auto-detected). Click **Deploy**.
4. After ~1 minute you'll have a live production URL. That's `main`.

## Stage 3 → watch the preview flow

The `feature/sunset-theme` branch you pushed will appear under
**Deployments** as a **Preview** with its own URL. Open it — the background
is dusk-purple with a stronger sunset glow, while production stays ocean-teal.
(When ready, open a Pull Request on GitHub and merge it to ship to production.)

> Screenshot for submission: the Vercel **Deployments** tab showing the
> Production deployment (main) and the Preview deployment (feature/sunset-theme).

## Stage 4 → attach the Neon database

1. In your Vercel project: **Storage → Create Database → Neon (Serverless
   Postgres) → Free**. Link it to the **Production** environment.
2. Vercel injects a `DATABASE_URL` env var automatically. (The app also accepts
   `POSTGRES_URL` as a fallback.)
3. **Redeploy** (Deployments → ⋯ → Redeploy) so the app picks up the variable.
4. Open your production URL, enter an email, submit. The counter increments and
   the email is stored. Reload — the number persists.

The `signups` table is created automatically on first write; emails are
de-duplicated. The displayed counter = 127 baseline + real signups.

To test locally instead, copy your Neon string into `.env`:

```bash
cp .env.example .env   # then paste your connection string into DATABASE_URL
```

---

## How it's wired

- `app/page.js` — landing UI (client component): headline, form, counter.
- `app/api/subscribe/route.js` — `GET` returns the live count, `POST` validates
  and stores an email.
- `lib/db.js` — Neon connection, auto-schema, insert + count helpers.
- `app/globals.css` — Skywake theme (ocean teal + sunset orange). The
  `--abyss` variable near the top is the one the feature branch changes.
