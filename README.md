# Talha Rusman: Portfolio

Personal portfolio of Talha Rusman, Full-Stack Developer | AI Engineer. Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint
```

## Contact form

The form on `/contact` sends mail through [Resend](https://resend.com) and works only when the server has these environment variables (copy `.env.example` to `.env.local` for development, or set them in your hosting provider):

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Resend API key. Never commit it. |
| `CONTACT_TO_EMAIL` | Address that receives the messages |
| `CONTACT_FROM_EMAIL` | Optional sender. The default (`onboarding@resend.dev`) delivers only to the Resend account owner until a domain is verified. |

Without the first two, the form is disabled and tells visitors to email directly. It never reports success unless Resend accepted the message.

## Resume

The downloadable resume is `public/resume/resume.pdf`. Replace the file to update it; the download button and the preview on `/resume` appear only when it exists.

## Project structure

```
src/app/         routes
src/components/  reusable components
src/sections/    page sections
src/data/        typed content (profile, projects, skills, experience)
src/lib/         utilities
src/styles/      global styles and design tokens
public/          images, project screenshots, resume PDF
```

## Documentation

- `PROJECT_CONTEXT.md`: goals, content, architecture, decisions
- `DESIGN_SYSTEM.md`: colors, typography, layout, motion
- `TASKS.md`: phase checklist
- `DEVELOPMENT_LOG.md`: history, decisions, errors and fixes
- `CLAUDE.md`: guidance for Claude Code

## Admin panel and content backend

All site content (profile, pages, experience, skills, projects) can be edited at `/admin`. The admin panel talks to a separate Express + MongoDB service in `backend/` (its own `package.json`); see [`backend/README.md`](backend/README.md) for setup. Without a backend the site uses the content in `src/data`, so it works either way.

## Deploying to Vercel

The Next.js site deploys to Vercel as-is (framework preset: Next.js, no `vercel.json` needed). The `backend/` folder is excluded from the upload by `.vercelignore`; host it separately.

1. Import the repository in Vercel. Build command `next build`, output handled automatically, Node 20 or newer.
2. Set environment variables in **Project → Settings → Environment Variables** as needed:

| Variable | Needed for | Notes |
|---|---|---|
| `SITE_URL` | Custom domain | e.g. `https://yourdomain.com`. Without it, Vercel's production domain is used for canonical URLs, sitemap and social previews. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL` | Contact form | Without them the form stays disabled and points visitors to email. `CONTACT_FROM_EMAIL` is optional. |
| `BACKEND_URL` | Admin-edited content | URL of the deployed backend, e.g. `https://portfolio-api.example.com`. Leave unset to use `src/data`. |
| `NEXT_PUBLIC_BACKEND_URL` | `/admin` | Same URL; exposed to the browser. Changing it needs a redeploy. |
| `REVALIDATE_SECRET` | Live updates after admin saves | Must equal `REVALIDATE_SECRET` in the backend's environment. |

3. On the backend host, set `FRONTEND_ORIGIN` and `FRONTEND_URL` to the Vercel site URL (custom domain if you have one) so CORS and refresh-after-save work.
4. Deploy, then check `/`, `/projects`, `/contact` and `/admin`.

Notes:
- The contact form's rate limit is in memory per server instance; on Vercel it limits each instance separately (the honeypot and validation still apply).
- Remote photos on the Expertise and Experience pages come from `images.unsplash.com` and are optimized by Next.js (counts toward Vercel image optimization usage).
