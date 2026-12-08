# Portfolio backend

Content API for the portfolio site. It stores every editable section (profile,
home, about, navigation, resume, experience, expertise, skills) and the projects
in MongoDB, signs the admin in, and tells the Next.js site to refresh after each
save. The admin panel itself is part of the site, at `/admin`.

It is a separate npm project: install and run it from this folder.

## First-time setup

1. **Install**
   ```bash
   cd backend
   npm install
   ```
2. **Create a MongoDB database.** The free MongoDB Atlas tier works: create a
   cluster, add a database user, allow your IP (or `0.0.0.0/0` for a hosted
   backend), and copy the connection string.
3. **Configure** — copy `.env.example` to `.env` and fill it in:
   - `MONGODB_URI`: the Atlas connection string (include a database name, e.g. `/portfolio`).
   - `ADMIN_EMAIL`: the email you will sign in with.
   - `ADMIN_PASSWORD_HASH`: run `npm run hash-password` and paste the line it prints.
   - `JWT_SECRET` and `REVALIDATE_SECRET`: long random strings, for example
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`.
   - `FRONTEND_ORIGIN` / `FRONTEND_URL`: where the site runs (`http://localhost:3000` locally).
4. **Seed the database** with the site's current content:
   ```bash
   cd ..            # repository root
   npm run content:export     # writes backend/seed/content.json from src/data
   cd backend
   npm run seed               # fills only what is missing; never overwrites edits
   ```
   `npm run seed:force` overwrites everything with the seed file.
5. **Point the site at the backend** — in the site's `.env.local`:
   ```
   BACKEND_URL=http://localhost:4000
   NEXT_PUBLIC_BACKEND_URL=http://localhost:4000
   REVALIDATE_SECRET=<same value as in backend/.env>
   ```
6. **Run both**
   ```bash
   cd backend && npm run dev     # API on http://localhost:4000
   npm run dev                   # site on http://localhost:3000 (from the root)
   ```
   Open http://localhost:3000/admin and sign in.

## Trying it without Atlas

`npm run dev:memory` starts a throwaway in-memory MongoDB, seeds it and serves
the API (admin `admin@example.com` / `local-dev-password`). Data is lost when
it stops. On Windows it may need the Microsoft Visual C++ Redistributable.

## How it fits together

- The site reads all content from `GET /api/content` (cached). If the backend is
  down or not configured, it falls back to the files in `src/data`, so it never
  breaks; when the backend comes back the live content returns within a minute.
- Every save is validated against strict schemas (`src/schemas.ts`) that mirror
  the site's data shapes. Invalid input is rejected with the exact field to fix.
- After a save the backend calls the site's `/api/revalidate`, and the next page
  view shows the change. If that call fails, the admin panel says so.

## API

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | — | Status and database connection |
| POST | `/api/auth/login` | — | `{ email, password }` → token (rate-limited) |
| GET | `/api/auth/me` | admin | Current admin |
| GET | `/api/content` | — | Everything the site renders |
| GET | `/api/sections` | admin | Section list with last-updated times |
| GET/PUT | `/api/sections/:key` | admin | Read / replace one section (`{ data }`) |
| GET | `/api/projects`, `/api/projects/:slug` | — | Projects in page order |
| POST | `/api/projects` | admin | Create (`{ data }`) |
| PUT | `/api/projects/:slug` | admin | Update, including a slug change |
| DELETE | `/api/projects/:slug` | admin | Delete |
| PUT | `/api/projects` | admin | Reorder (`{ slugs: [...] }`) |

## Scripts

| Script | Does |
| --- | --- |
| `npm run dev` | API with reload (reads `.env`) |
| `npm run build` / `npm start` | Compile to `dist/` and run it |
| `npm run seed` / `seed:force` | Load `seed/content.json` into MongoDB |
| `npm run validate-seed` | Check the seed file against the schemas, no database |
| `npm run hash-password` | Print a bcrypt hash for `ADMIN_PASSWORD_HASH` |
| `npm run smoke` | End-to-end test against an in-memory MongoDB |
| `npm run dev:memory` | Run the API on an in-memory MongoDB |

## Deploying

Host the backend on any Node host (Render, Railway, Fly.io…) with the same
environment variables, set `FRONTEND_ORIGIN`/`FRONTEND_URL` to the live site,
and set `BACKEND_URL`, `NEXT_PUBLIC_BACKEND_URL` and `REVALIDATE_SECRET` on the
site's host. Use HTTPS for both.

## Not included yet

- Image uploads: image fields take paths under the site's `public/` folder, so a
  new image still needs to be added to `public/` and deployed.
- Some design copy is still in page code rather than the database (for example
  page headlines like "Software that ships.", the process steps and the FAQ).
