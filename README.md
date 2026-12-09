# Digital Melody — landing page

Next.js (App Router) + Motion. Deploy on Vercel as-is.

```
npm run dev
npm run build
```

The homepage is available at `/en`, `/lv` and `/ru`. The root URL redirects
to `/en`.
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
- **Services** – every story starts the same way: a entry line draws in from the left with the bit on its tip, then the bit plays the service's story. Hover a stage to replay.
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
| Shared story parts (entry line, bit) | `src/components/landing/services/stories/common.tsx` |
| Mouse effect | `src/components/interactive/CodeField.tsx` |

## TODOS

## Call to action
- [ ] connect with calendar to reserve a call
- [ ] Awrite email
