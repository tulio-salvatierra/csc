import Cancellation from "./../../assets/images/policies/policy-cancellation.webp";
import Standing from "./../../assets/images/policies/policy-standing.webp";
import Children from "./../../assets/images/policies/policy-children.webp";
import GiftCard from "./../../assets/images/policies/policy-giftcard.webp";

/**
 * Studio policies — Carolina's copy (Oct 2026, revised Nov 2026).
 * Single source for the Policies page.
 */
export const policiesIntro =
  "Please review my studio policies before booking your appointment. These guidelines help maintain a professional, respectful, and comfortable experience for every client.";

export const policies = [
  {
    id: "cancellation",
    title: "Cancellation & Rescheduling Policy",
    image: Cancellation,
    imageAlt: "Appointment planner and gold pen on a neutral desk",
    paragraphs: [
      "Each appointment is reserved exclusively for you. A minimum of 48 hours’ notice is required for cancellations or rescheduling.",
    ],
    list: [
      {
        label: "No-shows:",
        text: "100% of the scheduled service cost will be charged.",
      },
    ],
    closing: "Thank you for your understanding and consideration.",
  },
  {
    id: "standing",
    title: "Standing Appointments Policy",
    image: Standing,
    imageAlt: "Appointment cards beside a green plant",
    paragraphs: [
      "Three consecutive cancellations or rescheduled appointments may result in the loss of standing appointment privileges. A non-refundable deposit of $75 will be required for future bookings.",
    ],
  },
  {
    id: "children",
    title: "Children Policy",
    image: Children,
    imageAlt: "Olive branch in soft natural light",
    paragraphs: [
      "To maintain a peaceful and relaxing environment and ensure our full attention during treatments, children accompanying clients must be 12 years of age or older. Additional guests are not permitted.",
      "Clients ages 12-17 may receive age-appropriate services with parental or legal guardian consent.",
    ],
  },
  {
    id: "gift-card",
    title: "Gift Card Policy",
    image: GiftCard,
    imageAlt: "Gift card tied with a satin ribbon",
    paragraphs: [
      "Gift cards are non-refundable, non-transferable, and cannot be redeemed for cash.",
      "Gift cards may be used toward services or retail products at Carolina Skin Centre.",
    ],
  },
];

