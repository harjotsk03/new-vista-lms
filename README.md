# New Vista Training — frontend prototype

Clickable LMS-style training & certification tracker for New Vista Society. Front-end only, with design seed data and localStorage persistence.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- GSAP (sparing page motion)
- Zustand + localStorage

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo personas

Use the avatar menu in the sidebar (or `/login`) to switch:

- **Staff** — Marisol Reyes (Care Aide)
- **Admin** — Janice Whitlock

Reset demo data from the same menu or Admin → Settings.

## What’s included

**Staff:** My training, course detail + certificate upload, certificates, help, first-time onboarding

**Admin:** Overview, members (list + matrix), member record, teams, courses, compliance, notifications, settings, invite modal, assign modal + bulk assign page

**Extras:** Invite & expiry email previews, toasts, role switching, persisted local state

Design source lives in `design/`.
