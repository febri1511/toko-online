# TokoKu - Online Store MVP

A full-featured online store built with **Next.js 16**, **TypeScript**, **Tailwind CSS**, **Prisma**, and **PostgreSQL**.

## Features

### Public Shop
- Product catalog with grid view (responsive: 1-4 columns)
- **Search** by name or description
- **Category filter**
- **Sort**: Newest, Price Low-High, Price High-Low
- **Pagination** (12 items/page)
- Product detail page with image, description, price, stock
- **Add to Cart** with cookie-based cart

### Checkout
- Guest checkout form (no account required)
- Shipping info: name, email, phone, address, city, province, postal code
- Fixed shipping fee: Rp 20.000
- Server-side subtotal / shipping / total calculation
- Order placed with status **PENDING**
- Cart cleared after successful order

### Authentication
- User registration (email + password)
- Login with credentials (email + password)
- Session via NextAuth.js JWT
- Password hashing with `crypto.scrypt`
- Protected routes with admin guard

### Admin Dashboard
- **Dashboard**: order/product stats, recent orders, quick links
- **Product Management**: CRUD (create, list, edit, delete)
  - Fields: name, slug (auto-generated), description, price, stock, category, image (file upload), active/inactive
- **Order Management**: list all orders, view order detail, update status (PENDING / PAID / CANCELLED)
- Admin-only pages protected via `getServerSession`

## Tech Stack

- **Next.js 16** (App Router, Server Actions, Turbopack)
- **TypeScript**
- **Tailwind CSS**
- **Prisma 6** + **PostgreSQL**
- **NextAuth.js v4** (credentials provider, JWT session)
- **Node.js native `crypto.scrypt`** for password hashing
- Local file upload for product images (saved to `public/uploads/`)

## Project Structure

```
src/
  app/
    (public)
      /                  # Shop homepage
      /product/[id]     # Product detail
      /cart             # Cart page
      /checkout         # Checkout form
      /order/success    # Order confirmation
      /login            # Login
      /register         # Registration
    (admin)
      /admin            # Dashboard
      /admin/products   # Product list / add / edit
      /admin/orders     # Order list / detail
    api/
      /api/auth/[...nextauth]
      /api/admin/products/upload
      /api/admin/orders/update-status
  components/
    admin/              # Admin UI components
    shop/               # Shop UI components
  server/
    auth.ts             # NextAuth config
    prisma.ts           # Prisma singleton
    hash.ts             # Password hash/verify
    cart/               # Cart storage, actions, checkout
    admin/products/     # Product CRUD queries & actions
    admin/orders/       # Order queries & actions
    shop/               # Shop product queries
  types/                # TypeScript module augmentation
```

## Getting Started

### 1. Prerequisites

- Node.js 20+
- PostgreSQL database (local or cloud)
- `npm` or `pnpm`

### 2. Setup

```bash
# 1. Clone and install
npm install

# 2. Copy environment file
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL and NEXTAUTH_SECRET

# 3. Generate NEXTAUTH_SECRET
openssl rand -base64 32
# Copy the output to NEXTAUTH_SECRET in .env.local

# 4. Setup database
npx prisma db push        # Create/migrate schema
npx prisma db seed       # Seed categories, products, admin account

# 5. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Default Admin Account

```
Email:    admin@example.com
Password: admin123
```

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Secret for JWT signing (min 32 chars) |
| `NEXTAUTH_URL` | Canonical URL (use `http://localhost:3000` locally) |
| `ADMIN_EMAIL` | Admin email for seeding (default: `admin@example.com`) |
| `ADMIN_PASSWORD` | Admin password for seeding (default: `admin123`) |
| `ADMIN_NAME` | Admin display name for seeding (default: `Admin`) |

## Available Scripts

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # ESLint check
npx prisma db push        # Push schema to DB
npx prisma db seed        # Seed data
npx prisma studio         # Open Prisma Studio (DB browser)
```

## Deployment to Vercel

1. Push code to a GitHub repository.
2. Connect the repo to Vercel.
3. Add environment variables in Vercel dashboard:
   - `DATABASE_URL` (PostgreSQL from Vercel Postgres or any external Postgres)
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` (your Vercel domain, e.g. `https://your-app.vercel.app`)
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_NAME`
4. Run build command: `npx prisma generate && next build`
5. After first deploy, run seed: `npx prisma db seed`

**Note for image uploads**: On Vercel (serverless), local file writes to `public/uploads/` are **not persistent** (files reset on cold start). For production, replace the upload handler with a cloud storage solution (e.g. Vercel Blob, AWS S3, Cloudinary).

## License

MIT
