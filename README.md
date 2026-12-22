# Subeshan Cobalakirouchenin — Portfolio

Personal portfolio of a web & AI developer from Puducherry, India. It's an editorial, scroll-driven site where every section has its own parallax effect.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis

## Sections and effects

| Section | Effect |
| --- | --- |
| Hero | Pinned scene. Each letter of the name scatters at its own depth, then a circular clip opens into the next section |
| About | Lines slide in from alternating sides; stats count up; optional photo with image parallax |
| Work | Index list that skews with scroll velocity; a hover preview card follows the cursor |
| Toolkit | Two crossing tapes whose speed and direction follow your scrolling |
| Path | Sticky heading; the timeline line draws itself; dates float at a different depth |
| Certifications | Sticky stacking deck; each card tips back as the next lands |
| Contact | Curtain reveal from below; contact form |

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + production build
```

Requires Node.js 20.9 or newer.

## Edit content

All text lives in [`lib/data.ts`](lib/data.ts): profile, about, stats, projects, journey, certifications and skills.

- **Résumé:** put the PDF in `public/` (e.g. `public/resume.pdf`) and set `resume: "/resume.pdf"`. Links appear in the nav and the contact section.
- **Photo:** put it in `public/` and set `photo: "/your-photo.jpg"`. It shows in the About section.
- **Repository count:** fetched live from GitHub, cached for a day. The number in `stats` is the fallback.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repo, and keep the detected Next.js settings.
3. Optional: add environment variables from [`.env.example`](.env.example).
   - The contact form works with no setup through [FormSubmit](https://formsubmit.co). The first message sends an "Activate Form" email to the inbox; click it once.
   - `RESEND_API_KEY` and `CONTACT_TO_EMAIL` switch the form to your own Resend account instead.
   - `GITHUB_TOKEN` lifts the GitHub API rate limit for the live repo count.
   - `NEXT_PUBLIC_SITE_URL` sets a custom domain. Otherwise the Vercel production URL is used.

The site also includes generated social preview images (`app/opengraph-image.tsx`), favicons (`app/icon.tsx` and `app/apple-icon.tsx`), `sitemap.xml`, `robots.txt`, security headers and Vercel Speed Insights.

## Motion and accessibility

Scroll effects run for every visitor. When **reduce motion** is on, the effects that play by themselves are turned off: the idle skill-tape drift and the spinning badge. Everything tied to scrolling still works.
