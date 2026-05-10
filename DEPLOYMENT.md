# Deployment Guide — TokoKu on Vercel

This guide walks you through deploying TokoKu to [Vercel](https://vercel.com) with PostgreSQL.

---

## Prerequisites

- [GitHub](https://github.com) repository with TokoKu code pushed
- [Vercel](https://vercel.com) account (free tier works)
- PostgreSQL database (see options below)

---

## 1. Database Setup

### Option A: Supabase (Recommended — Free Tier)

1. Create account at [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be provisioned
4. Go to **Settings > Database** in your Supabase dashboard
5. Copy the **Connection string** (URI format):

```
postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
```

### Option B: Other PostgreSQL Providers

Any external PostgreSQL 14+ works (Neon, Railway, Render, ElephantSQL, etc.). Copy the full connection URI.

---

## 2. Deploy to Vercel

### Step 1: Connect Repository

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click **Add New... > Project**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### Step 2: Configure Project

| Setting | Value |
|---|---|
| **Framework Preset** | Next.js |
| **Root Directory** | `.` (default) |
| **Build Command** | `npx prisma generate && next build` |
| **Output Directory** | `.next` (default) |

> **Note**: `npx prisma generate` is included in the build command so the Prisma client is generated before TypeScript type-checking runs.

### Step 3: Add Environment Variables

Go to **Environment Variables** and add each variable:

| Name | Value | Environments |
|---|---|---|
| `DATABASE_URL` | Your PostgreSQL connection URI | Production, Preview, Development |
| `NEXTAUTH_SECRET` | Run `openssl rand -base64 32` locally and paste | Production, Preview, Development |
| `NEXTAUTH_URL` | Your Vercel deployment URL (e.g. `https://tokoku.vercel.app`) | Production, Preview, Development |
| `ADMIN_EMAIL` | `admin@example.com` (or your preferred admin email) | Production, Preview, Development |
| `ADMIN_PASSWORD` | `admin123` (change this after first login!) | Production, Preview, Development |
| `ADMIN_NAME` | `Admin` | Production, Preview, Development |

**How to get `NEXTAUTH_SECRET`**:

```bash
# Run locally (requires OpenSSL installed)
openssl rand -base64 32
```

**How to get `NEXTAUTH_URL`**:

After your first deployment, Vercel gives you a URL like `https://tokoku-xxxx.vercel.app`. Use that exact URL (no trailing slash).

### Step 4: Deploy

Click **Deploy**. Vercel will build your project. If the build succeeds, your app is live.

---

## 3. Initialize the Database

After your app is deployed and live, you need to push the Prisma schema and seed data to your database.

### Step 1: Generate Prisma Client

Vercel build command already runs `npx prisma generate`, but you can verify by checking build logs for "Generated Prisma Client".

### Step 2: Push Schema (Create Tables)

Go to [vercel.com/cli](https://vercel.com/cli) to use Vercel CLI, or run locally:

```bash
# Set DATABASE_URL locally first
export DATABASE_URL="your-production-database-url"
npx prisma db push
```

### Step 3: Seed Data

Run the seed script to create the admin account and sample products:

```bash
# Set DATABASE_URL locally first
export DATABASE_URL="your-production-database-url"
npx prisma db seed
```

Expected output:
```
Seed selesai: { admin: 'admin@example.com', product: 'Produk Pertama', category: 'Umum' }
```

---

## 4. First Login

1. Visit your deployed site: `https://[your-app].vercel.app`
2. Go to `/login`
3. Login with:
   - **Email**: `admin@example.com`
   - **Password**: `admin123`
4. Change the admin password immediately after logging in!

---

## 5. Important Notes

### Image Upload — Not Persistent on Serverless

The current image upload implementation writes files to `public/uploads/` using Node.js `fs` module. **This will NOT work correctly on Vercel** because:

- Vercel uses serverless functions that don't have persistent filesystem storage
- Uploaded files are stored in an ephemeral filesystem that resets on each cold start
- All uploaded images will be **lost** after the first deployment or cold start

**For development**: Local uploads work fine. `public/uploads/` is gitignored so it won't pollute your repository.

**For production**: Replace `/api/admin/products/upload` with one of these options:
- **[Vercel Blob](https://vercel.com/docs/storage/vercel-blob)** — Official Vercel storage, works great with Next.js
- **Cloudinary** — Free tier, easy API, image optimization
- **AWS S3** — Full control, requires IAM setup
- **Uploadthing** — Simple file upload API for Next.js

The upload API route is at `src/app/api/admin/products/upload/route.ts` — just replace the `writeFile` logic with your chosen storage provider.

### Database Connection Limits

On free tiers (Supabase, Neon, etc.), connections may be limited. For production, consider:
- Using a connection pooler (Supabase Supavisor, pgBouncer)
- Setting `connection_limit=5` or similar in your connection string

### NEXTAUTH_URL

This must match your deployment URL exactly. If you use a custom domain, update it to `https://yourdomain.com`. Mismatch causes JWT verification failures and users will be unable to log in.

---

## 6. Redeploying After Changes

Simply push to the connected GitHub branch. Vercel auto-deploys on every push to the default branch.

For schema changes, re-run after deploy:
```bash
npx prisma db push && npx prisma db seed
```

---

## 7. Troubleshooting

### Build Fails — Prisma Client Not Found
Make sure `npx prisma generate` is in the build command before `next build`.

### Auth Not Working in Production
1. Check `NEXTAUTH_URL` matches your deployment URL exactly
2. Verify `NEXTAUTH_SECRET` is set (and not using the local/dev value)
3. Check Vercel environment variables for typos

### Database Connection Error
1. Verify `DATABASE_URL` is a valid PostgreSQL URI (not a connection pooler IP)
2. Check that your database allows connections from Vercel's IP ranges (or use Supabase which has no IP restrictions by default)
3. For Supabase: make sure **Connection Pooling** is enabled if using Supavisor, or use direct connection string on port 5432

### Images Not Loading After Upload
This is expected on serverless — see Section 5 above about image upload persistence.

---

## Quick Reference

```bash
# Local development
npm run dev

# Push schema to production DB
export DATABASE_URL="your-production-url"
npx prisma db push

# Seed production DB
export DATABASE_URL="your-production-url"
npx prisma db seed

# Build locally
npm run build

# Check for lint errors
npm run lint
```
