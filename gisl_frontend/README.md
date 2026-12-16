This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Analytics (Meta Pixel)

All tracking goes through `@/lib/analytics` — never call `fbq` directly (ESLint blocks it).

- `lib/analytics/catalog.ts` — the list of events and the data each needs. Add new events here first.
- `lib/analytics/providers/meta-pixel.ts` — the only file that talks to `window.fbq`.
- `app/components/analytics/AnalyticsRoot.tsx` — mounted in the root layout; loads the pixel and sends a PageView on every route change, so new pages need no extra code.
- `<TrackOnView event="…" params={…} />` — track a view from a server component.

| Event | Where |
| --- | --- |
| PageView | every route (automatic) |
| ViewContent | event detail page |
| AddToCart | apply form opened for a package |
| InitiateCheckout | application saved, before the Stripe redirect (`hooks/useApplicationCheckout.ts`) |
| Purchase | success page once payment is `succeeded` (`eventID = purchase-<reference>`, sent once) |
| SubmitApplication | same moment as Purchase (`eventID = application-<reference>`, sent once) |
| Lead | contact form success (`hooks/useContact.ts`) |
| Contact | any `mailto:`, `tel:` or WhatsApp link click, site-wide (`ContactClickTracker.tsx`) |

Env: tracking is on in production builds and off in `next dev`.
`NEXT_PUBLIC_ANALYTICS_ENABLED=true|false` forces it, `NEXT_PUBLIC_ANALYTICS_DEBUG=true` logs events to the console,
`NEXT_PUBLIC_META_PIXEL_ID` overrides the built-in pixel ID.
Check changes with the Meta Pixel Helper extension and Events Manager → Test Events.
