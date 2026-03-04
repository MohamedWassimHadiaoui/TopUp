# TOPUP TN — Digital Marketplace (Tunisia)

A production-ready Next.js website for **TOPUP TN**, a Tunisian digital marketplace selling gaming cards, streaming subscriptions, and tech licenses.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui components
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Backend**: API Routes with JSON file storage

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Create your .env.local (or copy the example)
cp .env.example .env.local

# 3. Edit .env.local with your actual values
# ADMIN_PASSWORD, WHATSAPP_NUMBER, etc.

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Default |
|---|---|---|
| `ADMIN_PASSWORD` | Password for /admin panel | `changeme` |
| `WHATSAPP_NUMBER` | Your WhatsApp number (no +, no spaces) | `21600000000` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Same number, exposed to client | `21600000000` |
| `NEXT_PUBLIC_SITE_URL` | Your site URL (for SEO/sitemap) | `http://localhost:3000` |

## Where to Edit

| What | File |
|---|---|
| **Product list** | `src/data/products.ts` |
| **Payment details** (D17/e-Dinar/bank numbers) | `src/app/checkout/page.tsx` (search `XXXXXXXX`) |
| **WhatsApp number** | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| **Admin password** | `.env.local` → `ADMIN_PASSWORD` |
| **Colors/theme** | `src/app/globals.css` |
| **Site metadata/SEO** | `src/app/layout.tsx` |
| **Legal text** | `src/app/legal/page.tsx` |
| **Logo** | `public/brand/topuptn-logo.png` |

## Pages

| Route | Description |
|---|---|
| `/` | Home page with hero, categories, featured products |
| `/catalog` | Full catalog with search + category filters |
| `/gaming` | Gaming category page |
| `/streaming` | Streaming category page |
| `/tech` | Tech category page |
| `/p/[slug]` | Product detail page |
| `/checkout?sku=...` | Checkout flow (form → payment → confirmation) |
| `/order/[id]` | Order status tracking |
| `/admin` | Admin panel (password protected) |
| `/legal` | Terms & refund policy |

## Deploy

```bash
npm run build
npm run start
```

For Vercel: push to GitHub and import. Set env vars in the Vercel dashboard.

> **Note**: Order data is stored in `data/orders.json`. For production with Vercel (serverless), consider replacing with a database (Supabase, PlanetScale, etc.). The code is structured for easy swapping — modify `src/lib/orders.ts`.

## License

Private — © TOPUP TN
