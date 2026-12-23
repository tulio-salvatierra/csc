import { BOOKING_PROVIDER } from "../constants/booking.js";

/**
 * General FAQs shown on the homepage and About page, and used for their
 * FAQPage structured data (so the schema always matches the visible text).
 *
 * Written as direct, self-contained answers: each one names the business and
 * Midland, so a search engine or AI assistant can quote it on its own.
 * Only facts already published on the site. Do not add prices, durations or
 * credentials here until Carolina confirms them (see
 * docs/clients/carolina-skin-centre/ai-visibility.md).
 */
export const generalFaqs = [
  {
    question: "How much does a facial cost at Carolina Skin Centre in Midland, TX?",
    answer:
      "The Signature Skin facial at Carolina Skin Centre in Midland, TX is 60 minutes and costs $120. Add-on treatments lengthen the visit and are priced separately.",
  },
  {
    question: "How much is a HydraFacial in Midland, TX?",
    answer:
      `Current HydraFacial pricing at Carolina Skin Centre is shown when you book online through ${BOOKING_PROVIDER}, or you can call (432) 638-0046 and ask before booking.`,
  },
  {
    question: "What is the difference between a HydraFacial and a customized facial?",
    answer:
      "A HydraFacial uses a specialized device with gentle suction and serums to cleanse, exfoliate, extract and hydrate. A customized facial combines cleansing, exfoliation, massage, masks and serums that Carolina selects for your skin after a consultation. If you are unsure which to book, call (432) 638-0046.",
  },
  {
    question: "Is there any downtime after a HydraFacial?",
    answer:
      "No. A HydraFacial has no downtime. You can return to normal activities and wear makeup right after your treatment.",
  },
  {
    question: "How often should I get a facial?",
    answer:
      "Every 4 to 6 weeks. That schedule keeps skin clean and hydrated and helps prevent clogged pores; Carolina adjusts it to your skin and goals.",
  },
  {
    question: "What skincare treatments are best for anti-aging?",
    answer:
      "At Carolina Skin Centre, the anti-aging options are HydraFacial, Nano-Needling and customized facials. They target fine lines, wrinkles and loss of elasticity and support collagen production.",
  },
  {
    question: "Does Nano-Needling hurt?",
    answer:
      "Most clients feel only a light prickling or pressure. Nano-Needling is much gentler than traditional microneedling, and most clients need no numbing.",
  },
  {
    question: "Does Carolina Skin Centre offer lash extensions?",
    answer:
      "No. Carolina Skin Centre offers lash tinting only, which darkens and defines your natural lashes for about four to six weeks.",
  },
  {
    question: "Where is Carolina Skin Centre and what areas does it serve?",
    answer:
      "Carolina Skin Centre is at 705 W Wadley Ave Suite 23, Midland, TX 79705. Clients come from Midland, Odessa, Andrews, Big Spring, Stanton and across the Permian Basin.",
  },
  {
    question: "How do I book an appointment at Carolina Skin Centre?",
    answer:
      `Book online through ${BOOKING_PROVIDER} from the website, or call Carolina at (432) 638-0046. Cancellations and rescheduling need at least 48 hours' notice.`,
  },
];
