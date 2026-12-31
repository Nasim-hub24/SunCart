# SunCart

> **Summer Essentials, Endless Sunshine.**

A modern, editorial summer lifestyle eCommerce website built with **Next.js (App Router)**, **Tailwind CSS**, **BetterAuth**, and **Animate.css**. Designed around a cohesive tropical lifestyle palette—warm cream (`#F8F5EB`), deep tropical green (`#173B35`), sunshine yellow (`#F5C451`), and soft coral (`#E9A18A`).

## Live URL

- **Production:** _Add your deployed URL here (e.g. Vercel)_

## Features

- **Editorial Homepage (`/`)**
  - Sticky responsive navbar with sun-inspired brand mark, quick search modal, shopping bag badge, auth-aware actions, and mobile drawer
  - Wide sunlit hero banner with honest `"UP TO 50% OFF"` promo pill and dual CTAs
  - Shop by Category (4 clickable image-led cards linking to filtered views)
  - Popular & Trending Products grid loaded from `data/products.json`
  - Summer Promotion Banner with verified demo savings matching product data
  - Summer Care Tips section (*Protect Your Skin*, *Stay Hydrated*, *Beat the Heat*)
  - Top Brands section clearly labeled as *Sample Brands*
  - Persistent deep-green footer with contact details, quick links, social links, and Privacy Policy
- **Full Products Catalog (`/products`)**
  - 12 summer essentials with consistent JSON schema (`id`, `name`, `brand`, `price`, `originalPrice`, `rating`, `stock`, `description`, `image`, `category`, `popular`, `isOnSale`, `highlights`)
  - Instant search, category filters, Summer Deals toggle, sorting (Featured, Price Low-High, Price High-Low, Top Rated), and helpful empty state
- **Protected Product Details (`/products/[id]`)**
  - Server-side session check via BetterAuth; unauthenticated visitors are redirected to `/login?callbackUrl=/products/[id]` and returned after sign-in
  - Large product imagery, rating stars, real stock states (including low-stock and sold-out handling), highlights, quantity picker, Add to Bag, and related items
- **Authentication (BetterAuth + SQLite)**
  - Email & password Login (`/login`) with validation, inline errors, toast feedback, and `callbackUrl` preservation
  - Registration (`/register`) with Name, Email, optional Photo URL (with live preview), and Password — redirects to `/login` after account creation
  - Google OAuth sign-in wired to BetterAuth (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`)
- **Profile & Update Information (Bonus Routes)**
  - Protected **My Profile (`/profile`)** displaying name, avatar, and email
  - Protected **Update Information (`/profile/update`)** supporting name and image URL updates via BetterAuth `updateUser`
- **Shopping Bag Drawer**
  - LocalStorage-persisted cart with live quantity updates, item removal, subtotal, free-shipping indicator, and demo checkout
- **Motion & Accessibility**
  - Subtle `animate.css` entrances paired with smooth CSS card lifts and image zooms, honoring `prefers-reduced-motion`

## Packages Used

| Package | Purpose |
| --- | --- |
| `next` (App Router) | Framework, routing, server-side route protection |
| `react` & `react-dom` | UI library |
| `tailwindcss` & `@tailwindcss/postcss` | Utility-first styling & design tokens |
| `better-auth` | Authentication (email/password, Google OAuth, profile updates) |
| `animate.css` | Intentional entrance animations respecting reduced motion |
| `lucide-react` | Crisp UI icons |
| `sonner` | Toast feedback notifications |
| `zod` | Schema validation dependency |

## Environment Variables

Copy `.env.example` to `.env.local` and configure your values:

```env
BETTER_AUTH_SECRET=your_random_32_char_secret_here
BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3000
DATABASE_PATH=./suncart-auth.sqlite

# Optional: enables Google OAuth Sign-In
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here
```

## Getting Started

Requires **Node.js 22.5+** (uses built-in `node:sqlite` — zero native addon compilation).

```bash
npm install
cp .env.example .env.local   # Add a secure BETTER_AUTH_SECRET
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000). BetterAuth SQLite tables are initialized automatically on first auth request.

## Project Structure

```text
app/
  page.tsx                    # Homepage
  products/page.tsx           # Full catalog & filters
  products/[id]/page.tsx      # Protected product details
  login/page.tsx              # Login
  register/page.tsx           # Registration
  profile/page.tsx            # Protected profile (bonus)
  profile/update/page.tsx     # Protected profile update (bonus)
  privacy/page.tsx            # Privacy Policy
  api/auth/[...all]/route.ts  # BetterAuth API handler
  api/auth/status/route.ts    # OAuth provider status endpoint
components/                   # Reusable UI components
data/products.json            # 12 structured summer products
lib/                          # Auth, product helpers, and utilities
public/images/                # Local high-resolution editorial & product photography
```
