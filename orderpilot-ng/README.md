# ORDERPILOT NG

A dark, emerald-accented SaaS starter for Nigerian small businesses. Built with Next.js App Router and plain CSS.

## Included in this first implementation

- Responsive SaaS dashboard shell
- Overview dashboard with illustrative metrics and charts
- Orders list with client-side search
- Add demo order interaction
- Products, customers, analytics, reports and settings roadmap placeholders
- SEO metadata and Vercel-ready Next.js structure

> Important: The current app is a frontend prototype. It uses sample data held in browser memory. It does not yet have authentication, a database, real payment processing, or live WhatsApp integration.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Create a GitHub repository named `orderpilot-ng`.
2. Upload/push the contents of this folder to the repository root.
3. Sign in to Vercel and choose **Add New → Project**.
4. Import `orderpilot-ng`.
5. Keep the detected framework as Next.js and click **Deploy**.

No environment variables are required for this demo version.

## Recommended next build stage

1. Create a Supabase project.
2. Add authentication and protected workspaces.
3. Create database tables for businesses, members, customers, products, orders and order items.
4. Replace demo state with secure server-side database operations.
5. Add payment checkout and subscription webhooks only after the core workflows are tested.

## Project structure

```text
orderpilot-ng/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── next-env.d.ts
├── next.config.ts
├── package.json
├── README.md
└── tsconfig.json
```
