# Colour palette

**Live palette: 3. Mist & Indigo** (applied 22 December 2026). Tokens in `app/globals.css`: `signal` is `#5b5bd6`, `signal-deep` is `#4338ca` for small accent text, and `signal-light` is `#8b8cf0` for accents on the dark sections. Indigo fills use light text.

The orange palette below was saved on 22 December 2026 (commit 7821e2e) before the switch. Contrast ratios are WCAG 2 measurements; normal-size text needs at least 4.5:1 and large text (24px+, or 19px+ bold) at least 3:1.

## Previous palette (orange)

Defined in the `@theme` block of [`app/globals.css`](../app/globals.css) and repeated as constants in the social images (`app/**/opengraph-image.tsx`, `app/icon.tsx`, `app/apple-icon.tsx`) and the contact emails (`app/api/contact/route.ts`).

| Token | Hex | RGB | Used for |
| --- | --- | --- | --- |
| `paper` | `#ece8df` | 236, 232, 223 | Page background (light sections) |
| `paper-2` | `#ded8cb` | 222, 216, 203 | Secondary light surface |
| `ink` | `#0e0e0e` | 14, 14, 14 | Text; dark sections (Activity, Path, Contact); `html` background |
| `muted` | `#77736a` | 119, 115, 106 | Secondary text and labels |
| `signal` | `#ff4f1f` | 255, 79, 31 | Accent: large type, buttons, hovers, accents on dark sections, text selection, focus outline |
| `signal-deep` | `#c2410c` | 194, 65, 12 | Accent for small text on the light background |

Email-only greys: `#8d887e` (labels), `#161616` (footer band), `#2a2a2a` (divider), `#b9b4aa` (quoted message).

Project and certificate accent colours (in [`lib/data.ts`](../lib/data.ts)): `#7c5cff`, `#10b981`, `#22d3ee`, `#f59e0b`, `#ef4444`, `#ec4899`, `#3b82f6`, `#a3e635`, `#34d399`, `#a78bfa`.

Contrast:

| Pair | Ratio |
| --- | --- |
| ink on paper | 15.8:1 |
| muted on paper | 3.9:1 (below 4.5 for small text) |
| signal on paper | 2.7:1 (large type only) |
| signal-deep on paper | 4.2:1 |
| signal on ink | 5.9:1 |
| paper on ink | 15.8:1 |

## Proposed alternatives

Each set maps onto the same tokens, so switching is a matter of replacing the values in `@theme` (plus the image and email constants). `accent-on-dark` is a lighter accent for the dark sections.

### 1. Ivory & Terracotta: the current look, softened

| Token | Hex | RGB |
| --- | --- | --- |
| `paper` | `#f6f2ea` | 246, 242, 234 |
| `paper-2` | `#ebe4d6` | 235, 228, 214 |
| `ink` | `#1c1917` | 28, 25, 23 |
| `muted` | `#625b52` | 98, 91, 82 |
| `signal` | `#e2572b` | 226, 87, 43 |
| `signal-deep` | `#ad3a12` | 173, 58, 18 |
| `accent-on-dark` | `#f08a5d` | 240, 138, 93 |

Contrast: ink on paper 15.7, muted 6.0, signal (large) 3.3, signal-deep 5.5, accent on dark 7.1.

### 2. Sage & Forest: calm and natural

| Token | Hex | RGB |
| --- | --- | --- |
| `paper` | `#f3f5f0` | 243, 245, 240 |
| `paper-2` | `#e2e8dc` | 226, 232, 220 |
| `ink` | `#18201b` | 24, 32, 27 |
| `muted` | `#56625a` | 86, 98, 90 |
| `signal` | `#3f9b6e` | 63, 155, 110 |
| `signal-deep` | `#2b6e4d` | 43, 110, 77 |
| `accent-on-dark` | `#6cc497` | 108, 196, 151 |

Contrast: ink on paper 15.2, muted 5.8, signal (large) 3.1, signal-deep 5.6, accent on dark 7.8.

### 3. Mist & Indigo: cool and technical (live)

| Token | Hex | RGB |
| --- | --- | --- |
| `paper` | `#f5f6fa` | 245, 246, 250 |
| `paper-2` | `#e5e8f1` | 229, 232, 241 |
| `ink` | `#141a2e` | 20, 26, 46 |
| `muted` | `#566074` | 86, 96, 116 |
| `signal` | `#5b5bd6` | 91, 91, 214 |
| `signal-deep` | `#4338ca` | 67, 56, 202 |
| `accent-on-dark` | `#8b8cf0` | 139, 140, 240 |

Contrast: ink on paper 16.0, muted 5.9, signal 5.0 (usable at any size), signal-deep 7.3, accent on dark 5.8.
