import { TELEPHONE, EMAIL, BOOKING_URL_2, INSTAGRAM, WHATSAPP, ADDRESS_URL } from "../../constants";
import SERVICES from "../blog/servicesPageCard";
import { getServiceDetailContent } from "../../data/serviceDetailContent";

const SITE_URL = "https://www.carolinaskincentre.com";

/** Stable ids so every page's JSON-LD points at the same business and person. */
const ORG_ID = `${SITE_URL}#organization`;
const CAROLINA_ID = `${SITE_URL}/about#carolina-alcala`;

/**
 * Profiles that identify this business elsewhere on the web (entity linking
 * for Google and AI assistants). Add the Google Business Profile, Yelp,
 * Facebook, Apple Maps and Bing Places URLs here once those listings are
 * confirmed (docs/clients/carolina-skin-centre/offsite-mentions.md).
 */
const SAME_AS = [...INSTAGRAM.map((link) => link.url), ADDRESS_URL];

/**
 * JSON-LD rendered inline with the page, so it is in the prerendered HTML
 * (scripts/prerender-meta.mjs) and leaves the page with its route. Escapes "<"
 * so text can't close the script tag.
 */
function JsonLd({ id, data }) {
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": ORG_ID,
    name: "Carolina Skin Centre",
    logo: `${SITE_URL}/icon-512.png`,
    image: `${SITE_URL}/og-image.jpg`,
    url: SITE_URL,
    telephone: TELEPHONE.replace("tel:", ""),
    email: EMAIL,
    description: "Carolina Skin Centre is a skincare studio in Midland, Texas, run by licensed esthetician Carolina Alcalá, with more than 18 years of experience. Services: HydraFacial, customized facials, Nano-Needling, dermaplaning and lash tinting.",
    hasMap: ADDRESS_URL,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: TELEPHONE.replace("tel:", ""),
        email: EMAIL,
        url: WHATSAPP[0].url,
        areaServed: "US",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "705 W Wadley Ave Suite 23",
      addressLocality: "Midland",
      addressRegion: "TX",
      postalCode: "79705",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "31.9974",
      longitude: "-102.0779",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    priceRange: "$$",
    areaServed: [
      {
        "@type": "City",
        name: "Midland",
        "@id": "https://www.wikidata.org/wiki/Q128282",
      },
      {
        "@type": "City",
        name: "Odessa",
      },
      {
        "@type": "City",
        name: "Andrews",
      },
      {
        "@type": "City",
        name: "Big Spring",
      },
      {
        "@type": "City",
        name: "Stanton",
      },
      {
        "@type": "AdministrativeArea",
        name: "Permian Basin",
      },
    ],
    knowsAbout: [
      "Skincare",
      "Facials",
      "HydraFacial",
      "Customized facials",
      "Nano-Needling",
      "Dermaplaning",
      "Lash tinting",
      "Anti-aging skincare",
      "European skincare techniques",
      "Naturopathic skincare",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Skincare Services",
      itemListElement: SERVICES.map((service) => {
        const { price } = getServiceDetailContent(service.slug) ?? {};
        return {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: `${SITE_URL}/services/${service.slug}`,
          },
          // Only services with a price published on the site.
          ...(price && { price, priceCurrency: "USD" }),
        };
      }),
    },
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: BOOKING_URL_2,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Book an Appointment",
      },
    },
    founder: {
      "@type": "Person",
      "@id": CAROLINA_ID,
      name: "Carolina Alcalá",
      jobTitle: "Licensed Esthetician",
      url: `${SITE_URL}/about`,
    },
    foundingDate: "2006",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "30",
    },
    sameAs: SAME_AS,
  };

  return <JsonLd id={"local-business"} data={schema} />;
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    name: "Carolina Skin Centre",
    url: SITE_URL,
    description: "Professional skincare services in Midland, Texas. Expert facial treatments with over 18 years of experience.",
    publisher: {
      "@type": "BeautySalon",
      "@id": ORG_ID,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-US",
  };

  return <JsonLd id={"website"} data={schema} />;
}

export function FAQSchema({ faqs = [] }) {
  if (faqs.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return <JsonLd id={"faq"} data={schema} />;
}

export function PersonSchema({ person = {} }) {
  if (!person.name) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": person.id || CAROLINA_ID,
    name: person.name,
    url: person.url || `${SITE_URL}/about`,
    jobTitle: person.jobTitle || "Licensed Esthetician",
    description: person.description,
    image: person.image,
    worksFor: {
      "@type": "BeautySalon",
      "@id": ORG_ID,
      name: "Carolina Skin Centre",
    },
    knowsAbout: person.expertise || [
      "Skincare",
      "Facial Treatments",
      "European Skincare Techniques",
      "Naturopathic Skincare",
      "Anti aging Treatments",
    ],
    ...(person.alumniOf && { alumniOf: person.alumniOf }),
    ...(person.awards && { award: person.awards }),
    ...(person.credentials && { hasCredential: person.credentials }),
  };

  const personId = `person${person.name.toLowerCase().replace(/\s+/g, "")}`;
  return <JsonLd id={personId} data={schema} />;
}

export function ServiceSchema({ services = [] }) {
  if (services.length === 0) return null;

  const serviceSchemas = services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    ...(service.url && { url: `${SITE_URL}${service.url}` }),
    description: service.description,
    provider: {
      "@type": "BeautySalon",
      "@id": ORG_ID,
      name: "Carolina Skin Centre",
      address: {
        "@type": "PostalAddress",
        streetAddress: "705 W Wadley Ave Suite 23",
        addressLocality: "Midland",
        addressRegion: "TX",
        postalCode: "79705",
        addressCountry: "US",
      },
    },
    areaServed: [
      { "@type": "City", name: "Midland" },
      { "@type": "City", name: "Odessa" },
      { "@type": "City", name: "Andrews" },
      { "@type": "City", name: "Big Spring" },
      { "@type": "City", name: "Stanton" },
    ],
    availableChannel: {
      "@type": "ServiceChannel",
      serviceLocation: {
        "@type": "Place",
        name: "Carolina Skin Centre",
        address: {
          "@type": "PostalAddress",
          streetAddress: "705 W Wadley Ave Suite 23",
          addressLocality: "Midland",
          addressRegion: "TX",
          postalCode: "79705",
        },
      },
    },
    ...(service.duration && {
      duration: service.duration,
    }),
    ...(service.price && {
      offers: {
        "@type": "Offer",
        price: service.price,
        priceCurrency: "USD",
      },
    }),
  }));
  return (
    <>
      {serviceSchemas.map((schema, index) => (
        <JsonLd key={index} id={`service-${index}`} data={schema} />
      ))}
    </>
  );
}

export function BreadcrumbSchema({ items = [] }) {
  if (items.length === 0) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };

  return <JsonLd id={"breadcrumb"} data={schema} />;
}

export function ArticleSchema({ article }) {
  if (!article) return null;
  const url = `${SITE_URL}/blog/${article.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    image: `${SITE_URL}/og-image.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: article.author,
      jobTitle: "Licensed Esthetician",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "BeautySalon",
      "@id": `${SITE_URL}#organization`,
      name: "Carolina Skin Centre",
    },
    about: article.relatedServices.map((slug) => ({
      "@type": "Service",
      url: `${SITE_URL}/services/${slug}`,
    })),
  };
  return <JsonLd id={"article"} data={schema} />;
}
