# Project rules
- Keep commercial facts in `src/lib/site-offer.ts` and derive shared offer copy from them; this prevents divergent prices, delivery times and renewal terms.
- Scroll entrance animations must leave content visible before intersection callbacks run; movement enhances the page but never gates access to content.
- Use the offer's stored social-image pointer for static and per-route share metadata so the image stays available on published pages.
