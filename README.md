<<<<<<< HEAD
# feedback_portal_sesi
=======
# SESI Internal Portal — Anonymous Feedback

A minimal anonymous feedback web app for **SESI VIT** student chapter. No user accounts, no login system — just a shared password gate and optional admin panel.

## Features

- **Password gate**: Entire site protected by a single shared password (env).
- **Anonymous feedback**: Submit and view feedback with type and message only (no identity).
- **Admin panel**: Separate password; delete feedback, mark reviewed, filter by type, simple analytics.
- **Session**: Correct password unlocks the site via `localStorage`; no auth backend.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Local JSON file storage (`data/feedback.json`)

## Setup

### 1. Install

```bash
npm install
```

### 2. Environment

Copy the example env and set your passwords:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

- `SESI_PORTAL_PASSWORD` — password everyone uses to access the site.
- `SESI_ADMIN_PASSWORD` — password for the admin panel at `/admin`.

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Enter the portal password to reach the dashboard.

### 4. Build

```bash
npm run build
npm start
```

## App Flow

1. **`/`** — Password gate. Enter portal password → redirect to dashboard.
2. **`/dashboard`** — Two actions: **Give Feedback** and **View Feedback**.
3. **`/submit`** — Submit anonymous feedback (type + message). Cooldown to reduce spam.
4. **`/feedbacks`** — View all feedback (reverse chronological). No identity, no comments.
5. **`/admin`** — Admin-only. Separate password. Delete, mark reviewed, filter by type, summary stats.

## Data Storage

- Feedback is stored in **`data/feedback.json`** (created automatically).
- Add `data/` to `.gitignore` so feedback is not committed.

### Vercel deployment

Vercel serverless functions do **not** have a persistent filesystem. So:

- **Option A**: Deploy as-is. Each function instance may use in-memory or `/tmp`; data can be lost between invocations or after cold starts. Fine for demos or low traffic.
- **Option B**: For persistent storage, use a small database or Vercel KV/Blob and replace the file-based storage in `lib/storage.ts` with that backend.

## Deploy to Vercel

1. Push the repo to GitHub.
2. In [Vercel](https://vercel.com), import the project.
3. Add environment variables:
   - `SESI_PORTAL_PASSWORD`
   - `SESI_ADMIN_PASSWORD`
4. Deploy. The build uses `npm run build`.

## Security Note

This is **psychological access control** for an internal student portal, not enterprise security. Passwords are in env; sessions are client-side. Sanitization and basic spam protection (cooldown, required fields) are in place. Do not use for sensitive or regulated data.

## License

MIT.
>>>>>>> 1c9ed0c (Initial SESI feedback portal)
