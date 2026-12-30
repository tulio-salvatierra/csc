import { BOOKING_PROVIDER } from "../constants/booking.js";

/**
 * Per-service detail content: article, optional sections and booking guidance, and FAQ for /services/:slug pages.
 * Keyed by service slug (see servicesPageCard.js).
 */
export const serviceDetailContent = {
  "dermaplaning-midland-tx": {
    article: `Dermaplaning is a non invasive skincare treatment that has gained popularity for its ability to reveal smoother, brighter skin by gently exfoliating the top layer of dead skin cells and removing fine vellus hair, often called peach fuzz, from the face. Performed with a sterile, surgical grade scalpel held at a precise angle, the procedure is safe, comfortable, and requires no downtime, making it an ideal add on to facials or a standalone treatment for those seeking a refreshed complexion.

The treatment works by physically sloughing off the outermost layer of dead skin cells that can make skin look dull, rough, or uneven. At the same time, the fine blade removes the soft, short hairs on the face that can trap makeup, dirt, and oil. The result is skin that looks and feels smoother, reflects light more evenly, and allows skincare products and makeup to glide on and absorb more effectively. Many clients notice an immediate glow and a more even texture after a single session.

Dermaplaning is suitable for most skin types, including those with dry or mature skin who want to improve texture and radiance without harsh chemicals or abrasive devices. It can be especially beneficial for individuals who feel their skin looks lackluster or who struggle with product buildup. Because the treatment is purely mechanical and does not involve heat or active ingredients, it is often well tolerated by sensitive skin when performed by a trained professional. However, it is typically not recommended for those with active acne, open breakouts, or certain skin conditions, so a consultation is important.

At Carolina Skin Centre, dermaplaning is performed with care and precision. Each session is tailored to your skin’s needs and can be combined with other treatments such as hydrating facials or a HydraFacial for enhanced results. After the treatment, your skin may be slightly more sensitive to the sun, so daily sunscreen and gentle skincare are recommended. With regular sessions every three to four weeks, many clients maintain a consistently smooth, luminous complexion that looks healthy and radiant.`,
    faqs: [
      { question: "Is dermaplaning safe for sensitive skin?", answer: "When performed by a licensed professional, dermaplaning is generally safe and well tolerated. It is a gentle, mechanical exfoliation with no chemicals or heat. I assess your skin during consultation to ensure the treatment is appropriate for you." },
      { question: "Will the hair grow back thicker or darker?", answer: "No. Vellus hair is fine and soft; removing it does not change its structure or color. It will grow back at the same rate and texture as before." },
      { question: "How often can I get dermaplaning?", answer: "I typically recommend every three to four weeks to maintain smoothness and support healthy cell turnover without over exfoliating." },
      { question: "Can I wear makeup after dermaplaning?", answer: "Yes. Many clients find makeup applies more smoothly after treatment. I recommend using clean brushes and gentle products for the first 24 hours." },
    ],
  },
  "hydrafacial-midland-tx": {
    "intro": "HydraFacial in Midland combines cleansing, exfoliation, extractions and hydration in one treatment. At Carolina Skin Centre, I tailor your care to your skin and the concerns you want to discuss.",
    "article": "My HydraFacial treatment uses a specialized device with gentle suction and nourishing serums to cleanse and hydrate your skin. It offers a different approach from a customized facial, which brings together products and techniques selected for your individual needs.",
    "sections": [
        {
            "heading": "What your treatment includes",
            "text": "Cleansing and exfoliation help remove surface buildup, followed by extractions and hydrating serums. I discuss your skin concerns with you so your treatment reflects your needs."
        },
        {
            "heading": "Choosing between HydraFacial and a customized facial",
            "text": "HydraFacial combines device-based cleansing and hydration. A customized facial allows me to select a combination of cleansing, exfoliation, massage, masks and serums. If you are unsure which to book, call me before choosing your appointment."
        },
        {
            "heading": "After your HydraFacial",
            "text": "HydraFacial is designed for no downtime. You can return to your normal activities and wear makeup right after your treatment, and I will share simple aftercare so you can keep caring for your skin at home."
        },
        {
            "heading": "How often to book",
            "text": "Many clients come back every four to six weeks to keep skin clean and hydrated. We will set a schedule that fits your skin and goals during your visit."
        },
        {
            "heading": "HydraFacial for Midland, Odessa and the Permian Basin",
            "text": "Clients visit my Midland studio from Odessa, Andrews, Big Spring and across the Permian Basin. If you are traveling in, call ahead and I will help you choose the right treatment before you book."
        },
        {
            "heading": "Your visit in Midland",
            "text": "Visit Carolina Skin Centre at 705 W Wadley Ave Suite 23, Midland, TX 79705. Before your appointment, let me know about your skin concerns and current routine so we can discuss suitable care and aftercare."
        }
    ],
    "relatedSlug": "facials-midland-tx",
    "relatedLabel": "Explore customized facials in Midland",
    "faqs": [
        {
            "question": "What does a HydraFacial include?",
            "answer": "The treatment combines cleansing, exfoliation, extractions and hydration using a specialized device and serums. I tailor care to your skin concerns."
        },
        {
            "question": "Should I book HydraFacial or a customized facial?",
            "answer": "HydraFacial uses device-based cleansing and hydration, while a customized facial combines products and techniques selected for you. Call me if you would like help choosing."
        },
        {
            "question": "How long should I allow for my appointment?",
            "answer": `Please confirm the appointment length and current price in ${BOOKING_PROVIDER} or contact me before booking.`
        },
        {
            "question": "Is there downtime after a HydraFacial?",
            "answer": "No. HydraFacial is designed for no downtime, so you can return to normal activities and wear makeup right after."
        },
        {
            "question": "How often should I get a HydraFacial?",
            "answer": "Many clients book every four to six weeks. I tailor the schedule to your skin and goals during your visit."
        },
        {
            "question": "Where can I book a HydraFacial in Midland?",
            "answer": `Book Carolina Skin Centre through ${BOOKING_PROVIDER} or call (432) 638-0046. The studio is at 705 W Wadley Ave Suite 23, Midland, TX 79705.`
        }
    ]
},

  "facials-midland-tx": {
    "intro": "A customized facial starts with your skin. At Carolina Skin Centre in Midland, I choose products and techniques around your concerns, whether you are looking for hydration, gentle exfoliation or care for sensitive or acne-prone skin.",
    "article": "Your skin needs can change, so I begin with a consultation and skin analysis. We discuss your skin history, current routine and goals before selecting your facial care.",
    "sections": [
        {
            "heading": "What to expect at your first facial",
            "text": "Your facial may include cleansing, exfoliation, extractions when appropriate, massage, and masks and serums selected for your skin. The combination depends on your consultation rather than a fixed routine for every client."
        },
        {
            "heading": "Care tailored to your skin",
            "text": "Tell me about dryness, sensitivity, congestion or other concerns when you visit. I combine European skincare techniques with individualized attention and discuss aftercare to help you care for your skin at home."
        },
        {
            "heading": "Skin care for the West Texas climate",
            "text": "Dry air, wind, dust and strong sun can leave skin dehydrated and congested at the same time. A professional facial cleanses, exfoliates and extracts more deeply than an at-home skin care routine, then restores the hydration and protection your skin type needs for a healthy glow."
        },
        {
            "heading": "Signature Skin facial: 60 minutes, $120",
            "text": "My Signature Skin facial is a 60-minute treatment and costs $120. When I customize it with add-on treatments, the visit runs longer, depending on what we add, and each add-on is priced separately."
        },
        {
            "heading": "Customized facial or HydraFacial?",
            "text": "A customized facial brings together products and techniques selected for you. HydraFacial uses a specialized device for cleansing, exfoliation, extractions and hydration. If you are new to facials or unsure where to start, call me for help choosing."
        }
    ],
    "relatedSlug": "hydrafacial-midland-tx",
    "relatedLabel": "Explore HydraFacial in Midland",
    "price": "120",
    "duration": "PT60M",
    "faqs": [
        {
            "question": "What happens during my first facial?",
            "answer": "We discuss your skin history and goals, then I assess your skin and tailor your care. Your facial may include cleansing, exfoliation, appropriate extractions, massage and a mask."
        },
        {
            "question": "Can a facial be customized for sensitive or acne-prone skin?",
            "answer": "I tailor products and techniques to your skin. Let me know about sensitivity, breakouts and your current routine so we can discuss suitable care."
        },
        {
            "question": "How often should I book a facial?",
            "answer": "I commonly recommend four to six weeks between facials, with your schedule tailored to your skin and goals during consultation."
        },
        {
            "question": "How should I prepare for my facial?",
            "answer": "Come with a clean face if you can, and skip retinoids, at-home peels and facial waxing for a few days before. Let me know about medications, allergies or recent treatments when you book."
        },
        {
            "question": "Will I break out after a facial?",
            "answer": "Most clients don't. If your skin was congested, a spot or two can surface in the first few days as pores clear. That settles quickly; avoid picking at it."
        },
        {
            "question": "Do I need facials if I already have a good skin care routine?",
            "answer": "A good routine keeps skin healthy day to day. A professional facial adds deeper exfoliation, extractions and treatment products, and it's a chance to check your skin and adjust your routine for the season."
        },
        {
            "question": "How long is a facial and how much does it cost?",
            "answer": "The Signature Skin facial takes 60 minutes and costs $120. Add-on treatments lengthen the visit and are priced separately."
        },
        {
            "question": "How do I book a customized facial in Midland?",
            "answer": `Use ${BOOKING_PROVIDER} to book Carolina Skin Centre or call (432) 638-0046 for help choosing a treatment.`
        }
    ]
},

  "nano-needling-midland-tx": {
    article: `Nano-Needling is an advanced, non invasive skincare procedure designed to rejuvenate your skin at a cellular level. This cutting edge treatment uses ultra fine nano needles to create microscopic channels on the skin’s surface, enhancing the absorption of serums and stimulating collagen production without the pain or downtime associated with traditional microneedling. At Carolina Skin Centre, I use Nano-Needling to help clients achieve smoother, firmer, and more radiant skin with minimal discomfort and no lengthy recovery.

The nano needles are so fine that they work primarily in the outermost layers of the skin, triggering natural repair and renewal without causing visible wounds or bleeding. This makes the treatment suitable for those who want the benefits of needling, improved texture, reduced appearance of fine lines and pores, and better product penetration, without the intensity of deeper microneedling. I often combine the procedure with targeted serums to maximize results, and many clients see a refreshed glow soon after.

Nano-Needling is ideal for individuals concerned with texture, dullness, fine lines, or uneven tone who prefer a gentle approach. I recommend a consultation to ensure it is right for you and to plan a series of treatments if needed. With consistent care and sun protection, Nano-Needling at Carolina Skin Centre can be a valuable part of your skincare journey in West Texas.`,
    faqs: [
      { question: "Does Nano-Needling hurt?", answer: "Most clients feel only a light prickling or pressure. It is significantly gentler than traditional microneedling and requires no numbing for most people." },
      { question: "Is there downtime after Nano-Needling?", answer: "Typically minimal. You may have slight redness for a short time; I will advise on aftercare and when you can resume normal activities and makeup." },
      { question: "How many sessions do I need?", answer: "Results can be seen after one treatment; a series of sessions is often recommended for optimal improvement. I will suggest a plan during your consultation." },
      { question: "Can Nano-Needling be combined with other treatments?", answer: "Yes. It can complement facials, HydraFacials, or other services. I will schedule and combine treatments safely based on your skin and goals." },
    ],
  },
  "lash-tinting-midland-tx": {
    article: `Lash tinting is a quick, low maintenance way to define your lashes without daily mascara. A semi permanent tint is applied to your natural lashes to darken them from root to tip, so even fine or light colored lashes look fuller and more noticeable.

At Carolina Skin Centre, I begin by cleansing the lash line and protecting the skin under your eyes. The tint is then carefully applied to your lashes while your eyes stay closed, left to process for a few minutes, and gently removed. The service is relaxing and usually takes less than half an hour.

Lash tinting is a good fit if you have light or fine lashes, want to skip mascara on vacation or during workouts, or simply want a polished look when you wake up. I do not offer lash extensions; tinting enhances the lashes you already have.`,
    faqs: [
      { question: "How long does lash tinting last?", answer: "Results typically last about four to six weeks, depending on your natural lash growth cycle." },
      { question: "Does lash tinting hurt?", answer: "No. Your eyes stay closed throughout the service, and most clients find it relaxing." },
      { question: "Do you offer lash extensions?", answer: "No. I offer lash tinting only, which darkens and defines your natural lashes." },
    ],
  },
};

export function getServiceDetailContent(slug) {
  return serviceDetailContent[slug] ?? null;
}
