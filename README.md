# Praveen Kumar V — Developer Portfolio

A clean, single-page developer portfolio built with **React**, **Vite**, and **CSS Modules**.

## Features

- **Modular Content Data:** Personal details, intro, projects, experience, skills, coding profiles, certifications, education, and contact links are split into separate files under `src/data/` (`profile.js`, `projects.js`, `experience.js`, `skills.js`, `codingProfiles.js`, `certifications.js`, `education.js`, `contacts.js`).
- **Accessible Navigation & Scrollspy:** Fixed top navigation bar with smooth anchor scrolling, active-section highlighting (`scroll-target-group` with `IntersectionObserver` fallback), mobile menu with `Escape` key support, and a skip-to-content link.
- **Responsive & Fast:** Plain, readable layout with no heavy animation or UI libraries.
- **Contact Form & Copy Actions:** Contact form submits via [`/api/contact`](api/contact.js) with a copy-to-clipboard button for email.

## Setup & Development

```bash
npm install
npm run dev
```

If you are using the Brevo contact form endpoint locally, copy `.env.example` to `.env.local` and configure `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, and `BREVO_SENDER_NAME` (it sends a self-email to `BREVO_SENDER_EMAIL` with the form details).

## Build & Deploy

```bash
npm run build
```

1. Run `npm run build` to generate the production bundle in `dist/`.
2. Deploy `dist/` to Vercel, Netlify, Render, or any static host (configure environment variables in your host if using `api/contact.js`).
3. Place your resume PDF at `public/resume.pdf` (or update `profile.resumeUrl` in `src/data/profile.js` to an external link).

## Lint

```bash
npm run lint
```
