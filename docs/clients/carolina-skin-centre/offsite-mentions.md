# Off-site mentions checklist (AI search visibility)

Created 2026-11-28. Why: AI assistants (ChatGPT, Perplexity, Gemini, Claude) recommend local businesses they see described the same way in several places. Semrush showed zero AI visibility for Carolina Skin Centre, and the site alone can't fix that. This is a to-do list for Tulio or Carolina. Nothing here has been created or posted.

## Use this exact NAP everywhere

Copy it character for character. Mismatches (Ste vs Suite, a different phone format, a different name) weaken the match.

| Field | Value |
|---|---|
| Name | Carolina Skin Centre |
| Address | 705 W Wadley Ave Suite 23, Midland, TX 79705 |
| Phone | (432) 638-0046 |
| Website | https://www.carolinaskincentre.com |
| Email | carolinaskincentre@yahoo.com |
| Booking | https://book.salonbiz.com/widget/#/welcome?comToken=c1185t201404101626pu568R8C68u8RJ4Pz98Mr |
| Instagram | https://www.instagram.com/carolinaskin |
| Owner | Carolina Alcalá, licensed esthetician |
| Hours | **Confirm with Carolina first.** The site's contact section says Tuesday to Friday, 9 AM to 6 PM; the structured data and llms-full.txt say Monday to Friday. Use whatever her Google Business Profile shows once she confirms it. |
| Category | Primary: Skin care clinic (or Facial spa). Secondary: Beauty salon, Day spa only if accurate. |
| Short description (≤250 chars) | Licensed esthetician Carolina Alcalá offers HydraFacial, customized facials, Nano-Needling, dermaplaning and lash tinting in Midland, TX, with more than 18 years of experience. Serving Midland, Odessa and the Permian Basin. |

## Checklist, in priority order

Tick each one, and paste the live profile URL in the last column. Every URL collected here goes into `SAME_AS` in `src/components/SEO/StructuredData.jsx` (one-line change).

| # | Where | Why it matters | Who | Done | Profile URL |
|---|---|---|---|---|---|
| 1 | **Google Business Profile**: verify NAP, hours, categories, services with prices, booking link, photos | Gemini and Google AI Overviews read it first | Carolina (owner login) | ☐ | |
| 2 | **Bing Places for Business**: claim, or import from Google | ChatGPT search and Copilot use Bing's index | Carolina or Tulio | ☐ | |
| 3 | **Apple Business Connect**: claim the Apple Maps listing | Siri, Apple Maps, Apple Intelligence | Carolina | ☐ | |
| 4 | **Yelp for Business**: claim, match NAP, add photos and services | Strong citation source for ChatGPT and Perplexity | Carolina | ☐ | |
| 5 | **Facebook page**: confirm one exists and its NAP matches | Common sameAs signal; also used by Bing | Carolina | ☐ | |
| 6 | **Midland Chamber of Commerce** (midlandtxchamber.com) member directory | Local authority link; check membership cost first (needs Tulio's OK before any spend) | Carolina | ☐ | |
| 7 | **HydraFacial "Find a Provider" locator** (hydrafacial.com) | Exact-match source for "HydraFacial in Midland" questions | Carolina (through her HydraFacial rep) | ☐ | |
| 8 | **SalonBiz public booking page**: business name, address and service names match the site | AI assistants often link the booking page | Carolina | ☐ | |
| 9 | **Nextdoor business page** | Local recommendations; often quoted | Carolina | ☐ | |
| 10 | **Local "best of" lists**: Midland Reporter-Telegram readers' choice, Odessa American, Visit Midland | Ask for inclusion; don't pay for placement | Tulio | ☐ | |
| 11 | **Reddit** (r/midlandtx, r/Odessa, r/Permian): no self-posting. If a "facial / esthetician recommendation" thread comes up, a real client can mention her | Perplexity and ChatGPT cite Reddit heavily, but promotion gets removed and backfires | Real clients only | ☐ | |
| 12 | Data aggregators (Data Axle, Foursquare, Neustar Localeze): check that the listing exists and is correct | They feed Apple, Bing and many small directories | Tulio (free checks only) | ☐ | |

## Rules

- Don't create accounts or pay for listings without Tulio's OK.
- Don't post reviews, and don't ask clients for reviews in exchange for anything.
- Rating numbers: don't publish a rating or review count anywhere until we have Carolina's real Google figures.
- After each new profile goes live, add its URL to `SAME_AS` and redeploy.

## Re-check

About 4 to 6 weeks after items 1 to 5 are done, re-run the Semrush AI visibility check, or ask ChatGPT/Perplexity "best facial in Midland TX" and "HydraFacial Midland TX", and note whether Carolina Skin Centre is named.
