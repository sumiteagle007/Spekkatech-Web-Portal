# Spekka Technologies

Corporate website for Spekka Technologies: technology, artificial intelligence, enterprise software, automation, digital transformation, and healthcare revenue cycle work.

## Run locally

```bash
npm install
npm run dev
```

The development server listens on [http://127.0.0.1:4317](http://127.0.0.1:4317).

```bash
npm run build
npm start
```

## What is on the site

- Home, About, Solutions, Products, Industries, Innovation & AI, Insights, Contact
- Solution and insight detail pages
- Privacy Policy and Terms & Conditions
- Contact form with validation and an honest delivery result

## Editing content

Most copy lives in `src/content`:

- `site.ts` — contact details, social links, and review mode
- `solutions.ts` — set `status` to `"available"` once an offering is confirmed
- `products.ts`, `industries.ts`, `innovation.ts`, `insights.ts`, `company.ts`

KaryaHR and ABsquareHR overview videos live in `public/products`. Rebuild them with `python3 scripts/render-product-videos.py` (needs Python Pillow and ffmpeg). The videos use fictional sample records only.

While `reviewMode` is `true`, unconfirmed categories are labeled Proposed. Set it to `false` after the content has been confirmed.

The official logo is `public/brand/spekka-logo.png`, trimmed from the supplied artwork and otherwise unchanged.

## Contact delivery

The form first posts the visitor email to `/api/contact/otp`. The server rejects an invalid address, then emails a 6-digit code to that visitor. The enquiry is posted to `/api/contact` only after the visitor enters the correct code. A submission is reported as received only after delivery succeeds.

Every accepted enquiry is emailed through Resend to `CONTACT_TO_EMAIL`, or to `sumit.chowdhary@spekkatech.com` when that variable is unset. OTP and enquiry mail both need `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and a dedicated `CONTACT_OTP_SECRET` of at least 32 characters. The OTP secret must not be the Resend API key. If `CONTACT_OTP_SECRET` is missing, the contact channel fails closed.

If `CONTACT_WEBHOOK_URL` is also set, the same enquiry is posted to that HTTPS webhook after the email is sent. A webhook alone does not deliver the enquiry.

If email sending is not configured, the form tells the visitor the message was not sent.

The production origin is `https://spekkatech.com`. Set `NEXT_PUBLIC_SITE_URL` only when a build should publish a different origin.

## Continuous integration and deployment

GitHub Actions runs lint, typecheck, and a production build on every push to `main` and on every pull request. The workflow is `.github/workflows/ci.yml`. `npm run typecheck` runs `next typegen` first so Next.js route types such as `LayoutProps` exist before `tsc`. CI uses Node.js 24.

AWS Amplify deploys the site. `amplify.jsonc` tells Amplify to install with `npm ci` and build with the Next.js adapter. This GitHub repository is already connected to the Amplify app:

- A push to `main` deploys the `production` environment, which serves `https://spekkatech.com`.
- Other branches deploy to the `preview` environment.

GitHub Actions does not deploy, and this repository stores no deploy secrets.

In the Amplify console, set `NEXT_PUBLIC_SITE_URL` to `https://spekkatech.com` for the production environment. Contact OTP and enquiry mail still need `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_OTP_SECRET`. Generate `CONTACT_OTP_SECRET` with a CSPRNG and store it as a sensitive Amplify variable. Do not reuse `RESEND_API_KEY` for that value. Set `CONTACT_TO_EMAIL` only to override the default inbox. Set `CONTACT_WEBHOOK_URL` only when a webhook should also receive the enquiry.

OTP challenges are single-use, guesses are capped per challenge, and contact POSTs must come from `https://spekkatech.com` or `https://www.spekkatech.com`. Rate limits and OTP consume state live in process memory with eviction. Amplify can run more than one isolate, so a shared rate-limit store is still a remaining gap until one exists without adding a new paid service.

## Brand

- Teal `#0E7490`
- Electric blue `#1E5EFF`
- Slate `#5A6B82`
- Ink `#0B1220`
- White `#FFFFFF`
- Mist `#F7F9FC`
