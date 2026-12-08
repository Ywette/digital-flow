# Digital Flow — landing page

Next.js (App Router) + Motion. Deploy on Vercel as-is.

```
npm run dev
npm run build
```

The homepage is available at `/en`, `/lv` and `/ru`. The root URL redirects
to `/en`. The current public URL is `https://digital-flow-one.vercel.app`.
Canonical URLs, language alternates, `/sitemap.xml` and `/robots.txt` use the
Vercel production domain when available. Set `SITE_URL` to override it.

In Google Search Console, add the public site as a URL-prefix property. For
HTML-tag verification, set `GOOGLE_SITE_VERIFICATION` in Vercel to the tag's
`content` value and redeploy. After verification, submit `sitemap.xml` and
inspect the three language URLs.

## Concept: "the bit"
One black square ties the whole page together:
- **Intro** – circuit traces and data dust condense into a chip; the bit pulses and unspools into the title.
- **Cursor** – the cursor *is* the bit (inverts what's under it, shows live coordinates).
- **Services** – every story starts the same way: a flow line draws in from the left with the bit on its tip, then the bit plays the service's story. Hover a stage to replay.
- **Background** – a dot matrix that decodes into code glyphs around the pointer; clicks send a ripple.

## Where things live
| What | File |
|---|---|
| All text, per language (LV / EN / RU) | `src/i18n/dictionaries.ts` |
| Name, email | `src/content/site.ts` |
| Service order | `src/content/services.ts` |
| Scroll-following bit | `src/components/interactive/ScrollBit.tsx` |
| Intro timeline | `src/components/landing/intro/engine.ts` (`T`) |
| Service stories | `src/components/landing/services/stories/*` |
| Shared story parts (flow line, bit) | `src/components/landing/services/stories/common.tsx` |
| Mouse effect | `src/components/interactive/CodeField.tsx` |

## Custom capital "F"
STCaiyun's own capital F looks like a lowercase "f", so the title uses a tiny
one-letter font in front of it (`public/fonts/df-capital-f.woff2`, applied only
to "F" via `unicode-range`). It's drawn from scratch to match STCaiyun's
proportions; tweak and rebuild with `python scripts/make-capital-f.py`
(needs `pip install fonttools brotli`).

## STCaiyun font — before going live
The title font currently loads from onlinewebfonts.com. That file is the full
Chinese font (~3 MB) and STCaiyun is a commercial SinoType font.

1. Get a web licence for STCaiyun.
2. Subset it to the glyphs you need (~10 KB):
   `pip install fonttools brotli`
   `pyftsubset STCAIYUN.TTF --text="Digital Flow" --flavor=woff2 --output-file=public/fonts/stcaiyun.woff2`
3. In `src/app/globals.css`, put `url("/fonts/stcaiyun.woff2") format("woff2")`
   first in the `@font-face` `src` list and remove the onlinewebfonts URLs
   (and the `preconnect` in `src/app/layout.tsx`).

## TODOS

## Call to action
- [ ] connect with calendar to reserve a call
- [ ] Awrite email
