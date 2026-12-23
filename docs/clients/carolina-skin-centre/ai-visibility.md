# AI search visibility: changes and open facts

2026-11-28. Semrush showed zero AI/LLM visibility. Tulio approved five fixes.

## Shipped in code (PR "AI search visibility")

- **FAQs**: one shared list in `src/data/faqs.js`. Direct answers that name the business and Midland, so they can be quoted on their own. Shown on the homepage (new section above Contact) and the About page. FAQPage schema uses the same array, so schema and visible text always match. Before this, the homepage FAQ schema had no visible FAQ on the page.
- **Entity schema** (`StructuredData.jsx`): BeautySalon gets logo, hasMap, contactPoint (phone, email, WhatsApp), sameAs (Instagram plus the Google Maps link), the $120 price on the Customized Facials offer, a stable `@id` for Carolina that the About page Person schema shares, and a trimmed knowsAbout (removed keyword stuffing such as "skin near me").
- **About page**: "Experience & credentials" block, using only facts already on the site.
- **robots.txt**: one group explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended and others. OAI-SearchBot, the crawler behind ChatGPT search, was missing before.
- **llms.txt / llms-full.txt**: "Quick answers" section built from the same FAQ list, Signature Skin price, current booking URL.

## Needs Carolina (nothing invented in the meantime)

1. **Hours**: the contact section says Tuesday to Friday; the schema and llms-full.txt say Monday to Friday. Left as is, per the brief. Which is right? Then match the Google Business Profile.
2. **HydraFacial price and length**: the biggest AI question ("how much is a HydraFacial in Midland"). Right now the answer points to SalonBiz or a phone call.
3. **Credentials**: Texas esthetician license (number optional), school or training, certifications (for example HydraFacial-certified provider), year she started. These go in the About credentials block and the Person schema (`hasCredential`, `alumniOf`).
4. **Founding year**: the schema says `foundingDate: 2006`, which would be 20 years, but the copy says "18+ years". Which is right?
5. **Spanish**: llms.txt says "Se habla español", but the visible site never says so. If she does serve clients in Spanish, add it to the site and schema (`knowsLanguage`).
6. **Profile URLs**: Google Business Profile share link, Facebook, Yelp and others, for `sameAs` (see `offsite-mentions.md`).
7. **Rating**: Google showed 4.9 with 46 reviews (45 five-star) on 2026-12-22. The schema carries no rating on purpose, because Google's guidelines rule out copied or self-controlled ratings. The homepage line is `reviewCountLabel` in `src/components/Review/reviews.js`.
