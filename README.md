# Simple Blog

A minimal blog built with **Next.js**, **Elysia**, **Better Auth**, **Drizzle**, and **Neon Postgres**.

## Setup

1. Copy env file and fill in your values:

```bash
cp .env.example .env
```

2. Install dependencies:

```bash
bun install
```

3. Push the database schema:

```bash
bun run db:push
```

4. Start the dev server:

```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

| File | Purpose |
|------|---------|
| `lib/auth.ts` | Better Auth server config |
| `lib/auth-client.ts` | Auth client for login/signup in the browser |
| `lib/db.ts` + `lib/schema.ts` | Database connection and tables |
| `server/routes/posts.ts` | Blog API (list, create, delete) |
| `server/protected-route.ts` | Mounts auth + `auth` macro for protected routes |
| `app/api/[[...slugs]]/route.ts` | Elysia app wired into Next.js |
| `app/page.tsx` | Blog home page |
| `app/login/page.tsx` | Sign in / sign up |
| `app/new/page.tsx` | Write a new post (requires login) |

## Commands

```bash
bun dev          # start dev server
bun run db:push  # sync schema to database
bun run build    # production build
```
