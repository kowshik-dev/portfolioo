# kowshik.dev — Next.js portfolio

A responsive, minimal developer portfolio starter using JavaScript, React, Next.js App Router and plain CSS. No database or paid service is needed.

## Run locally

Install Node.js 22 LTS or newer and open this folder in VS Code.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The first install creates package-lock.json; commit that lockfile to Git to make subsequent installs reproducible. Dependencies initially use latest tags so the current framework versions are resolved at install time.

## Customize before publishing

- `app/profile.js`: replace the example bio, education, skills, sample project cards and contact links with accurate information. Set email to a `mailto:` URL. Remove unused sample projects.
- `app/globals.css`: colors, typography, responsive layout.
- `app/page.js`: React components and section layout.
- `app/layout.js`: title, description and SEO metadata.
- Optional: place your real CV in `public/resume.pdf` and set `resume: '/resume.pdf'` in profile.js. Only publish information you want to make public.

Run `npm run build` before uploading to check the production build.

## Deploy to Vercel

1. Create a GitHub repository called `kowshik-portfolio` and upload the source (including package-lock.json, excluding node_modules and .next).
2. Sign in to https://vercel.com/new with GitHub and import that repository.
3. Select the Next.js framework preset, leave the build defaults, and click Deploy. Use a Hobby account for personal, noncommercial use within free limits.
4. In the project settings, open Domains and add `kowshik.dev` (and optionally `www.kowshik.dev`).
5. In your DNS provider, enter the exact records Vercel shows. If you use Cloudflare, set the relevant records to DNS only initially. Preserve unrelated email records. Wait for verification and HTTPS provisioning.
6. Push future changes to the production branch to deploy automatically.

Official docs: https://vercel.com/docs/domains/set-up-custom-domain

This starter uses sample content, not verified personal credentials. Install and build on your machine to verify dependencies and runtime.
