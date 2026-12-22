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

While `reviewMode` is `true`, unconfirmed categories are labeled Proposed. Set it to `false` after the content has been confirmed.

The official logo is `public/brand/spekka-logo.png`, trimmed from the supplied artwork and otherwise unchanged.

## Contact delivery

The form posts to `/api/contact`. A submission is reported as received only after delivery succeeds.

Configure either path:

1. Email through Resend: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`
2. An HTTPS webhook: `CONTACT_WEBHOOK_URL`

If neither is configured, the form tells the visitor the message was not sent.

The production origin is `https://spekkatech.com`. Set `NEXT_PUBLIC_SITE_URL` only when a build should publish a different origin.

## Continuous integration and deployment

GitHub Actions runs lint, typecheck, and a production build on every push to `main` and on every pull request. The workflow is `.github/workflows/ci.yml`.

AWS Amplify deploys the site. `amplify.jsonc` tells Amplify to install with `npm ci` and build with the Next.js adapter. After the GitHub repository is connected to the Amplify app:

- A push to `main` deploys the `production` environment, which serves `https://spekkatech.com`.
- Other branches deploy to the `preview` environment.

In the Amplify console, set `NEXT_PUBLIC_SITE_URL` to `https://spekkatech.com` for the production environment. Contact delivery still needs `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL`, or `CONTACT_WEBHOOK_URL`.

## Brand

- Teal `#0E7490`
- Electric blue `#1E5EFF`
- Slate `#5A6B82`
- Ink `#0B1220`
- White `#FFFFFF`
- Mist `#F7F9FC`
