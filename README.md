# Kenyan Newsroom

A modern Kenyan digital publication built with Next.js, Supabase and Vercel.

## Current build
- Responsive editorial homepage and category navigation.
- Article pages designed for original reporting, attribution and source links.
- Editorial safeguards: sensitive or high-impact stories must be reviewed by a human before publication.
- Supabase will store articles, sources, editorial status and publishing records.
- Vercel will host the app and scheduled discovery workflows.

## Local development

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local` and add the Supabase project URL and publishable key when the project is provisioned.

## Editorial integrity

Automated discovery and AI drafting are not verification. Do not publish unverified claims, copy source articles, or automatically publish high-risk reporting. Every story must provide original value, attribution and links to credible sources.
