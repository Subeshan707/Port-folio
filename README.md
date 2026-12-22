# Subeshan Cobalakirouchenin — Portfolio

Personal portfolio of a web & AI developer from Puducherry, India. It's an editorial, scroll-driven site where every section has its own parallax effect.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · GSAP ScrollTrigger · Lenis

## Sections and effects

| Section | Effect |
| --- | --- |
| Hero | Pinned scene. Each letter of the name scatters at its own depth, then a circular clip opens into the next section. Availability badge |
| About | Lines slide in from alternating sides; stats count up; optional photo with image parallax |
| Work | AI / Web / Mobile filters; index list that skews with scroll velocity; a hover preview card with the project image follows the cursor. Each row opens a case study |
| Activity | Live GitHub and LeetCode numbers (cached for a day): count-ups, language and difficulty bars, recently pushed repos |
| Toolkit | Two crossing tapes whose speed and direction follow your scrolling |
| Path | Sticky heading; the timeline line draws itself; dates float at a different depth |
| Certifications | Sticky stacking deck; each card tips back as the next lands |
| Contact | Curtain reveal from below; copy-email button; contact form |

Other pages:

- **`/work/[slug]`**: one case study per project, with a parallax title, image reveal, results, approach timeline, stack and a next-project link. Each has its own generated social image.
- **`/resume`**: a printable résumé built from `lib/data.ts`; *Save as PDF / Print* gives a clean white A4 page.
- **404**: custom page with digits that follow the pointer.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + production build
```

Requires Node.js 20.9 or newer.

## Edit content

All text lives in [`lib/data.ts`](lib/data.ts): profile, about, stats, projects, journey, certifications and skills.

- **Projects:** each entry in `projects` feeds the Work list and its case study (`overview`, `problem`, `approach`, `features`, `stack`, `results`). Add a screenshot to `public/work/` and set `image` to use it; without one a cover is generated.
- **Résumé:** `resume: "/resume"` points at the built-in printable page. To use a PDF instead, put it in `public/` and set `resume: "/resume.pdf"`. Empty hides the links.
- **Availability:** the hero badge text is `availability`. Empty hides it.
- **Photo:** put it in `public/` and set `photo: "/your-photo.jpg"`. It shows in the About section.
- **Live stats:** GitHub (`lib/github.ts`) and LeetCode (`lib/leetcode.ts`) are fetched at build time and refreshed daily. If LeetCode is unreachable its card is hidden; the GitHub numbers fall back to `stats`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project**, import the repo, and keep the detected Next.js settings.
3. Optional: add environment variables from [`.env.example`](.env.example).
   - The contact form works with no setup through [FormSubmit](https://formsubmit.co). The first message sends an "Activate Form" email to the inbox; click it once.
   - `RESEND_API_KEY` and `CONTACT_TO_EMAIL` switch the form to your own Resend account, which sends a branded email in the site's style with a one-click reply button.
   - `GITHUB_TOKEN` lifts the GitHub API rate limit for the live repo count.
   - `NEXT_PUBLIC_SITE_URL` sets a custom domain. Otherwise the Vercel production URL is used.

The site also includes generated social preview images (`app/opengraph-image.tsx`), favicons (`app/icon.tsx` and `app/apple-icon.tsx`), `sitemap.xml`, `robots.txt`, security headers, Vercel Speed Insights and Vercel Web Analytics. Turn on **Analytics** in the Vercel project dashboard to start collecting page views.

## Motion and accessibility

Every interactive element shows an orange outline when reached by keyboard, and a *Skip to content* link appears on the first Tab.

Scroll effects run for every visitor. When **reduce motion** is on, the effects that play by themselves are turned off: the idle skill-tape drift and the spinning badge. Everything tied to scrolling still works.
