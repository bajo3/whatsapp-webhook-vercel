# WhatsApp Webhook (Vercel) - Minimal Next.js

This is a minimal Next.js App Router project that exposes a webhook endpoint for Meta (WhatsApp Cloud API):

- **GET** `/api/whatsapp/webhook` → webhook verification (returns `hub.challenge`)
- **POST** `/api/whatsapp/webhook` → receives webhook events

## Quick start

```bash
npm i
cp .env.example .env.local
npm run dev
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project** → Import repo → Deploy.
3. In Vercel → Project → **Settings** → **Environment Variables**:
   - `META_VERIFY_TOKEN` (a string you choose)
   - `META_APP_SECRET` (optional but recommended)
4. Redeploy.

## Configure Meta Webhooks

In Meta Developers → Webhooks:
- **Callback URL**:
  - `https://YOUR_PROJECT.vercel.app/api/whatsapp/webhook`
- **Verify Token**:
  - same as `META_VERIFY_TOKEN`

## Test verification

Open:

`/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=YOUR_TOKEN&hub.challenge=123`

It should reply with:

`123`
