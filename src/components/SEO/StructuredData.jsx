import { TELEPHONE, EMAIL, BOOKING_URL_2 } from "../../constants";
import SERVICES from "../blog/servicesPageCard";

const SITE_URL = "https://www.carolinaskincentre.com";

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
    "@id": `${SITE_URL}#organization`,
    name: "Carolina Skin Centre",
    image: `${SITE_URL}/og-image.jpg`,
    url: SITE_URL,
    telephone: TELEPHONE.replace("tel:", ""),
    email: EMAIL,
    description: "I provide professional skincare services in Midland, Texas: HydraFacials, customized facials, Nano-Needling, dermaplaning and lash tinting with over 18 years of experience.",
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
      "skincare",
      "Facial Treatments",
      "facials",
      "skin care facials",
      "spa and facial",
      "face and spa",
      "skin care treatments",
      "skin care treatment near me",
      "skin esthetician",
      "skin near me",
      "HydraFacial",
      "Customized Facials",
      "Nano-Needling",
      "Dermaplaning",
      "Lash Tinting",
      "Anti aging Treatments",
      "European Skincare Techniques",
      "Naturopathic Skincare",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Skincare Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          url: `${SITE_URL}/services/${service.slug}`,
        },
      })),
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
      name: "Carolina Alcalá",
      jobTitle: "Licensed Esthetician",
    },
    foundingDate: "2006",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      bestRating: "5",
      worstRating: "1",
      ratingCount: "30",
    },
    sameAs: [
      "https://www.instagram.com/carolinaskin",
    ],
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
      "@id": `${SITE_URL}#organization`,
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
    "@id": `${SITE_URL}#person${person.name.toLowerCase().replace(/\s+/g, "")}`,
    name: person.name,
    jobTitle: person.jobTitle || "Licensed Esthetician",
    description: person.description,
    image: person.image,
    worksFor: {
      "@type": "BeautySalon",
      "@id": `${SITE_URL}#organization`,
      name: "Carolina Skin Centre",
    },
    knowsAbout: person.expertise || [
      "Skincare",
      "Facial Treatments",
      "European Skincare Techniques",
      "Naturopathic Skincare",
      "Anti aging Treatments",
    ],
    alumniOf: person.alumniOf,
    award: person.awards,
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
      "@id": `${SITE_URL}#organization`,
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
