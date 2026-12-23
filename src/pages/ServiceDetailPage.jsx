import { useParams, Link } from "react-router-dom";
import NotFound from "./notFound";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactSection from "../components/contacts/ContactSectionContacts1";
import FloatingCallbutton from "../components/floatingCallButton";
import SEO from "../components/SEO/SEO";
import { BreadcrumbSchema, FAQSchema, ServiceSchema } from "../components/SEO/StructuredData";
import services from "../components/blog/servicesPageCard";
import { getServiceDetailContent } from "../data/serviceDetailContent";
import { SERVICE_SEO } from "../data/seoMeta";
import { pushBookingClick } from "../utils/gtm";
import BookingButton from "../components/BookingButton";
import { BOOKING_URL_2, TELEPHONE, PHONE_DISPLAY, ADDRESS, ADDRESS_URL } from "../constants";
import { BOOKING_PROVIDER } from "../constants/booking.js";
import { useRef } from "react";
import { useFadeInAnimation } from "../hooks/useFadeInAnimation";
import "../App.css";
import VideoBackdrop from "../components/VideoBackdrop/VideoBackdrop";
import devicePoster from "../assets/images/video-posters/device-facial.webp";
import facialPoster from "../assets/images/video-posters/customized-facial.webp";

const serviceVideos = {
  "hydrafacial-midland-tx": { src: "/videos/device-facial.mp4", poster: devicePoster },
  "facials-midland-tx": { src: "/videos/customized-facial.mp4", poster: facialPoster },
};

export default function ServiceDetailPage() {
  const { serviceSlug } = useParams();
  const service = services.find((s) => s.slug === serviceSlug);
  const content = service ? getServiceDetailContent(serviceSlug) : null;

  const fadeRefs = useRef([]);
  fadeRefs.current = [];
  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) fadeRefs.current.push(el);
  };
  useFadeInAnimation(fadeRefs);

  if (!service || !content) {
    // Unknown slug: show the 404 page. The server already answers 404 for
    // these URLs (no prerendered file), so Google drops them cleanly.
    return <NotFound />;
  }

  const { article, faqs, intro, sections, relatedSlug, relatedLabel, price, duration } = content;
  const seoName = service.seoName || service.name;
  const seoMeta = SERVICE_SEO[service.slug] || {
    title: `${seoName} in Midland, TX | Carolina Skin Centre`,
    description: `${seoName} in Midland, TX at Carolina Skin Centre. ${service.description}`,
  };
  const trackCall = (where) => () => pushBookingClick(`service:${service.slug}:${where}`, "phone");
  const coverVideo = serviceVideos[serviceSlug];
  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.name, url: `/services/${service.slug}` },
  ];

  return (
    <>
      <SEO
        title={seoMeta.title}
        description={seoMeta.description}
        url={`/services/${service.slug}`}
      />
      <BreadcrumbSchema items={breadcrumbs} />
      <FAQSchema faqs={faqs} />
      <ServiceSchema services={[{ title: seoName, description: service.description, url: `/services/${service.slug}`, price, duration }]} />
      <main className="parent-page">
        <div className="header">
          <Header />
        </div>
        <div className="content">
          {/* Hero: service name + image */}
          {coverVideo ? (
            <VideoBackdrop key={serviceSlug} src={coverVideo.src} poster={coverVideo.poster} className="service-video-cover" label={`${seoName} background video`}>
              <h1>{seoName}<span>in Midland, TX</span></h1>
              <Link to="/services" className="service-video-back">Back to services</Link>
            </VideoBackdrop>
          ) : (
          <section ref={addToRefs} className="bg-white">
            <div className="bg-cover bg-center bg-services">
              <div className="flex flex-col items-center justify-center mb-16 pt-24 pb-12">
               
                <h1 className="m-3 text-center text-white text-5xl md:text-7xl font-bold">
                  {seoName}
                  <span className="block mt-2 text-2xl md:text-3xl font-light">
                    in Midland, TX
                  </span>
                </h1>
                <Link
                  to="/services"
                  style={{ fontFamily: "Grapevine", textTransform: "uppercase" }}
                  className="mb-4 font-[Grapevine] inline-block bg-black/20 uppercase text-white text-sm font-light px-2 py-1 rounded no-underline hover:bg-black/30 transition-colors"
                >
                  Back to Services
                </Link>
              </div>
            </div>
          </section>
          )}

          {intro && (
            <section className="bg-white px-4 py-8 text-center" aria-label="Book your treatment">
              <p className="max-w-3xl mx-auto mb-6 text-gray-700 leading-relaxed">{intro}</p>
              <BookingButton href={BOOKING_URL_2} label={"Book Your Experience"} variant="light" trackingSource={`service:${service.slug}:intro`} />
              <p className="mt-4">Need help choosing? <a className="underline" href={TELEPHONE} onClick={trackCall("intro")}>Call {PHONE_DISPLAY}</a></p>
            </section>
          )}

          {/* Article + featured image */}
          <section ref={addToRefs} className="bg-white py-12 md:py-16">
            <div className="max-w-4xl mx-auto px-4 md:px-6">
              <div className="mb-10 overflow-hidden rounded-sm">
                <img
                  src={service.icon}
                  style={service.iconPosition ? { objectPosition: service.iconPosition } : undefined}
                  alt={service.iconAlt || `${service.name} skin care facial treatment at Carolina Skin Centre`}
                  className="w-full h-auto object-cover max-h-[420px]"
                />
              </div>
              <div className="prose-like">
                {article.split("\n\n").map((paragraph, i) => (
                  <p key={i} className="text-gray-600 mb-6 leading-relaxed">
                    {paragraph.trim()}
                  </p>
                ))}
              </div>
              {sections?.map((section) => (
                <section key={section.heading} className="mt-8">
                  <h2 className="text-2xl md:text-3xl mb-4">{section.heading}</h2>
                  <p className="text-gray-600 leading-relaxed">{section.text}</p>
                </section>
              ))}
              {relatedSlug && (
                <aside className="mt-8 p-6 bg-gray-100 rounded-sm">
                  <Link className="underline" to={`/services/${relatedSlug}`}>{relatedLabel}</Link>
                  <address className="not-italic mt-4"><a className="underline" href={ADDRESS_URL}>{ADDRESS}</a></address>
                  <p className="mt-4">Book online through {BOOKING_PROVIDER}. Review my <Link className="underline" to="/policies">studio policies</Link> before booking.</p>
                </aside>
              )}
              <div className="mt-10 text-center">
                <BookingButton href={BOOKING_URL_2} label={"Book Your Experience"} variant="light" trackingSource={`service:${service.slug}:article`} />
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-24 bg-gray-100 grid place-items-center" ref={addToRefs}>
            <div className="container w-full max-w-5xl mx-auto px-4">
              <div className="text-center mb-16">
                <h2 className="fs-1 mb-6 leading-relaxed text-center font-heading">
                  FAQ
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                  Common questions about my {service.name} service.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    ref={addToRefs}
                    className="bg-white py-8 px-6 md:px-10 rounded-sm shadow-sm"
                  >
                    <h3 className="leading-relaxed mb-4 font-heading text-xl md:text-2xl">
                      {faq.question}
                    </h3>
                    <p className="text-gray-500 leading-relaxed mb-0">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
              <div className="text-center">
                <p className="mb-6 text-gray-500">Have more questions?</p>
                <a className="underline" href={TELEPHONE} onClick={trackCall("faq")}>Call Carolina at {PHONE_DISPLAY}</a>
              </div>
            </div>
          </section>

          <ContactSection />
        </div>
        <div className="footer">
          <Footer />
        </div>
      </main>
      <FloatingCallbutton />
    </>
  );
}
