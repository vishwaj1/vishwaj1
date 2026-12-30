# Vishwanth Jakka — Portfolio

Personal site for Vishwanth Reddy Jakka, a forward-deployed engineer. The home page is a scroll through the work. `/classic` keeps the previous site. `/themes` keeps the earlier visual studies.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5005](http://127.0.0.1:5005).

Contact form submissions are stored in memory for local development (no database required).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server (API + Vite) on port 5005 |
| `npm run build` | Production client build |
| `npm run check` | TypeScript check |

## Projects

Homepage project rows are `builds` in `client/src/site/copy.ts`; each links to its story in `cases` (`/work/:slug`). Keep `client/src/site/agent.md` in step. `client/public/deploy-day.html` and `client/public/study-guide.html` are self-contained pages served as they are.

## /hi and the business card

The printed business card's QR code opens `vishwanth.dev/hi?ref=card`, served by `client/src/site/hi-business.tsx`. Its main action is booking a free 15-min call (Calendly link in `client/src/site/copy.ts`). The numbered `/hi/:n` card pages from the earlier card concept still work (`client/src/site/hi.tsx`).

Backend is Supabase (client-side, anon key). Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` locally and as GitHub secrets for the deploy. Without them the page still works and the lead form falls back to text/email links.

- **Leads:** the "Not ready for a call?" form inserts into `public.leads` (anon can insert, never read). See `supabase/migrations/`.
- **Telegram alerts:** a trigger on `public.leads` calls the `notify-lead` edge function (`supabase/functions/notify-lead`, deployed with JWT verification off). It needs the Supabase secrets `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
- **Keep-alive:** `.github/workflows/supabase-keepalive.yml` reads one row every 5 days so the free Supabase project doesn't pause. Run it by hand from the Actions tab to test.
- **Analytics (Umami):** `hi_view`, `card_scan`, `calendly_clicked`, `text_clicked`, `email_clicked`, `lead_submitted`.
