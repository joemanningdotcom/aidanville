# AI Danville

Website for [AI Danville](https://aidanville.com). Joe Manning does local consulting for tech and AI with small businesses in Danville, Alamo, San Ramon, and the Tri-Valley, and teaches owners and staff to run the tools themselves.

Tech consulting is at `/tech`. AI consulting is at `/ai`. The site also has the fixed price ladder, local AI help pages, starter packs led by gyms and studios, a short about, and a contact form. Built with Next.js (App Router), TypeScript, and Tailwind. It deploys on Vercel with no extra config.

Search and answer engines can read `/sitemap.xml`, `/robots.txt`, and `/llms.txt`.

The QR chat page is `/chat`. It answers from the site copy until `XAI_API_KEY` or `OPENAI_API_KEY` is set. `XAI_API_KEY` is used first. Optional model overrides are `XAI_CHAT_MODEL` and `OPENAI_CHAT_MODEL`.

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Deploy

Connect this repo in Vercel. Framework preset: Next.js. Build command: `npm run build`. No environment variables are required for the first deploy.

The public address is `https://aidanville.com` (`src/config/site.ts`). That host is `metadataBase` for Open Graph and Twitter images.

## Contact form

The form posts to `POST /api/contact`. It checks the name, business, email, and message, and it ignores submissions that fill the hidden honeypot.

- If `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are **both** set, the note is emailed through the [Resend REST API](https://resend.com/docs/api-reference/emails/send-email) (`POST https://api.resend.com/emails`). A successful send still redirects a plain form post to `/thanks`.
- If either one is missing, the API returns 503 with `code: "email_unavailable"`. If Resend fails, it returns 502 with the same code. The visitor is not told the note was sent. The form keeps what they typed and offers a prefilled email, plus a copy of the note. A plain form post gets the same message on the HTML error page.
- Logs record a short event such as `email_unavailable` or `email_sent`. They do not include the visitor’s name, email, or message.

Optional `CONTACT_FROM_EMAIL` is the From address. It must be a sender you have verified in Resend. When it is unset, the from address is `AI Danville <hello@aidanville.com>`.

Copy `.env.example` to `.env.local` for local trials. Do not commit real keys.

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | only to send mail | Resend API key |
| `CONTACT_TO_EMAIL` | only to send mail | Where chat requests are delivered |
| `CONTACT_FROM_EMAIL` | no | Verified From address. Defaults to the inbox in `src/config/site.ts` |

There is also a plain mailto link in the contact section, using the address in the config file.

## Copy, prices, and placeholders

Visitor-facing words, prices, the photo, Ivan’s testimonial, and the public email live in [`src/config/site.ts`](src/config/site.ts). Tech and AI consulting pages live in [`src/config/consulting.ts`](src/config/consulting.ts). Search those files for `TODO(Joe)` before launch.

## Brand

The logo is a gold `#D9A23B` **Ai** in Poppins Bold. The lowercase i, dot included, is scaled so its height matches the A. **DANVILLE** sits underneath in oak green `#2F4A3A` Poppins SemiBold, letter-spaced to the width of the Ai. The mark’s own background is cream `#F6F0E1` on the square icon. The header logo is transparent. On the dark theme, DANVILLE is cream `#F6F0E1` (`public/brand/logo-dark.png`). The light page chrome is cream `#FBF7EE`. Dark is the default page background, `#1F3127`.

The logo has no mountain, oak trees, oak leaves, concentric circles, or seal. The Town of Danville owns a registered oak-tree-in-circles mark.

Regenerate the rasters with `python scripts/brand/make_icon.py` (Pillow and numpy). Poppins is under the SIL Open Font License. See `scripts/brand/fonts/OFL.txt`. Nunito, still used for display type, is under the same license. See `assets/OFL.txt`.
