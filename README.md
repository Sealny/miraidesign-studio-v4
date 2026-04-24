# Mirai Design Studio v4

Marketing website for Mirai Design Studio, built with Next.js 16, React 19, and Tailwind CSS v4.

## What is included

- Premium single-page studio website
- SEO-ready metadata, sitemap, robots, manifest, and social share images
- Privacy page and 404 page
- Contact form with Zod validation and Resend email delivery
- Typed content/config structure for easier maintenance

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` values into your local environment or hosting platform:

- `NEXT_PUBLIC_SITE_URL`
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

If the email variables are not configured, the contact form will show a graceful fallback message with direct contact links instead of silently failing.

## Quality checks

```bash
npm run lint
npm run build
```

## Launch notes

- Review and replace any commercial copy that needs final approval.
- Add approved case studies or testimonials when available.
- Confirm the production domain in `NEXT_PUBLIC_SITE_URL`.
- Verify Resend sender/domain configuration before launch.

See [MARKET_AUDIT.md](./MARKET_AUDIT.md) for the audit and fix plan that drove this implementation.
