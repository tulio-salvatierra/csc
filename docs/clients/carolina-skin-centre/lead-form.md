# Lead intake form

Lives in the Contact section (`#contact`) on Home, Services and every service page.

## What it collects
- First name, last name, email, phone, message
- **How did you find us?** (required): Instagram, Facebook, TikTok, Google, Referral, Other (+ optional detail)
- Hidden, automatic: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, ad click id (fbclid/gclid/ttclid), referrer, landing page, page submitted from.
  UTMs are saved on the first page of the visit (`src/utils/attribution.js`), so they survive browsing before the form is filled.

## Where submissions go
FormSubmit (free, no account) emails each lead to `carolinaskincentre@yahoo.com` as a table. Reply-to is the lead's email, so Carolina can just hit Reply.

**One-time activation:** the first submission triggers an "Activate Form" email from FormSubmit to that inbox. Nothing is delivered until Carolina clicks it (check spam). After activation, FormSubmit shows a random alias string; optionally swap the email in `ENDPOINT` (`src/components/LeadForm/LeadForm.jsx`) for that alias so the address is not in the request URL.

## Tracking (GTM)
On a successful send the form pushes:

```js
{ event: "lead_submit", lead_source, utm_source, utm_medium, utm_campaign, referrer, page_path }
```

In GTM: Custom Event trigger `lead_submit` -> GA4 event tag `generate_lead` with `lead_source` etc. as event params (register them as custom dimensions in GA4 to report on them).

## Spam
Honeypot field (`company_website`) hidden off-screen; filled = silently dropped. FormSubmit adds its own filtering; captcha is off for a smoother form.

## Tag your links so the data is useful
- Instagram bio: `https://carolinaskincentre.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio`
- Facebook page: `...?utm_source=facebook&utm_medium=social&utm_campaign=page`
- TikTok bio: `...?utm_source=tiktok&utm_medium=social&utm_campaign=bio`
- Google Business Profile website link: `...?utm_source=google&utm_medium=organic&utm_campaign=gbp`
