/**
 * Articles at /blog/:slug. Plain data with no imports so the build-time
 * prerender (scripts/prerender-meta.mjs) can read titles and descriptions.
 *
 * DRAFT CONTENT: every article needs Carolina's OK before it is merged.
 * Only facts already published on the site (no new prices, durations,
 * results or credentials).
 */
export const ARTICLES = [
  {
    slug: "hydrafacial-vs-facial-dry-skin-west-texas",
    title: "HydraFacial vs. Customized Facial for Dry West Texas Skin",
    seoTitle: "HydraFacial vs. Facial for Dry Skin in Midland, TX | Carolina Skin Centre",
    description:
      "Dry air, wind, dust and sun leave West Texas skin dehydrated and congested. Carolina explains when to book a HydraFacial and when a customized facial fits better.",
    datePublished: "2026-11-28",
    dateModified: "2026-11-28",
    author: "Carolina Alcalá",
    relatedServices: ["hydrafacial-midland-tx", "facials-midland-tx"],
    summary:
      "Short answer: if your skin feels dry and congested at the same time, both treatments help. Book a HydraFacial when you want a deep clean and hydration with no downtime. Book a customized facial when your skin is sensitive, acne-prone or you are not sure what it needs, because I choose every step after a consultation.",
    sections: [
      {
        heading: "Why West Texas skin feels dry and congested at the same time",
        paragraphs: [
          "Dry air, wind, dust and strong sun are part of life in Midland and Odessa. Together they pull moisture out of the skin while dust and buildup settle into pores. The result is skin that can feel tight and flaky yet still break out or look dull.",
          "That combination is why a good at-home routine is not always enough. A professional facial cleanses, exfoliates and extracts more deeply than you can at home, then restores the hydration and protection your skin needs.",
        ],
      },
      {
        heading: "What a HydraFacial does",
        paragraphs: [
          "A HydraFacial uses a specialized device with gentle suction and nourishing serums. In one treatment it cleanses, exfoliates, extracts impurities and hydrates the skin.",
          "There is no downtime. You can go back to your day and wear makeup right after. Many clients book every four to six weeks to keep skin clean and hydrated.",
        ],
      },
      {
        heading: "What a customized facial does",
        paragraphs: [
          "A customized facial starts with a consultation and skin analysis. We talk about your skin history, your current routine and your goals, and then I choose the steps: cleansing, exfoliation, extractions when appropriate, massage, and masks and serums selected for your skin.",
          "Because nothing is fixed, it is a good choice for sensitive or acne-prone skin, or when dryness and congestion show up in different areas. My Signature Skin facial is 60 minutes and $120; add-on treatments lengthen the visit and are priced separately.",
        ],
      },
      {
        heading: "Which one should you book?",
        paragraphs: [
          "Choose a HydraFacial if your skin feels dull, dehydrated or congested and you want a thorough clean and hydration with no downtime, for example before an event.",
          "Choose a customized facial if your skin is sensitive or acne-prone, if this is your first facial, or if you want care built around several concerns at once.",
          "Still not sure? Call me at (432) 638-0046 before you book and we will choose together.",
        ],
      },
      {
        heading: "Keeping skin hydrated between visits",
        paragraphs: [
          "Every four to six weeks is a good rhythm for most clients. Between visits, daily sunscreen and gentle skincare matter even more in a dry, sunny climate like ours. At your appointment I will share simple aftercare so the results last.",
        ],
      },
    ],
  },
];

export function getArticle(slug) {
  return ARTICLES.find((article) => article.slug === slug) ?? null;
}
