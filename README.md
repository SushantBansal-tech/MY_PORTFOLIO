# Sushant Bansal — Portfolio

A dark, premium portfolio built with Next.js 14 (App Router), TypeScript,
Tailwind CSS, and Framer Motion — positioned around AI agent / autonomous
systems engineering rather than a student resume.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

This is a standard Next.js app — deploys to Vercel with zero config:

```bash
npm i -g vercel
vercel
```

(Or connect the repo directly in the Vercel dashboard.)

## Before you publish — replace these placeholders

All editable copy and contact info lives in `lib/data.ts` at the top of the
file, in `siteConfig`:

- `email` — your real email
- `github` — your GitHub profile URL
- `linkedin` — your LinkedIn profile URL
- `resumeUrl` — currently points to `/resume.pdf`; drop your actual resume
  PDF into the `public/` folder with that filename, or update the path
- `calendlyUrl` — your real scheduling link (or remove the button in
  `components/Contact.tsx` if you don't want one)

Also check `github` / `demo` links inside each project object in
`lib/data.ts` (`projects` array) — these currently point to
`github.com/your-username/...` placeholders.

## Wiring up the contact form

The form in `components/Contact.tsx` currently opens the visitor's email
client via a `mailto:` link (zero backend required, but not ideal on
mobile). For a real inbox-delivered submission, swap the `handleSubmit`
function for a POST to a service like Formspree, Resend, or your own
`/api/contact` route — the form fields and validation are already wired,
only the submit handler needs to change.

## Notes on the design

- Color palette, fonts (Space Grotesk / Inter / JetBrains Mono — Satoshi
  was swapped for JetBrains Mono since Satoshi isn't freely distributable
  via `next/font`), and dark theme follow the brief exactly.
- The hero's animated diagram cycles through three of your real systems
  (ED Triage Context Engine, Voyage AI's agent graph, the Tizen MCP agent)
  instead of a generic particle network — it's meant to be the one
  memorable, signature element on the page.
- All project and solution copy is drawn from your real work. Update
  `lib/data.ts` any time a project, metric, or timeline detail changes.
