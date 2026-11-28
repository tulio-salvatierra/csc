import Header from "../components/Header/Header";
import Hero from "../components/Hero";
import ContactSection from "../components/contacts/ContactSectionContacts1";
import BrandsSection from "../components/BrandSection/BrandsSectionLogoClouds1";
import Footer from "../components/Footer";
import "../App.css";
import Services from "../components/Services";
import FacialsIntro from "../components/FacialsIntro/FacialsIntro";
import BeforeAfter from "../components/BeforeAfter/BeforeAfter";
import VideoBooking from "../components/VideoBooking/VideoBooking";
import SingleReviewCarousel from "../components/Review/Review";
import Solutions from "../components/Solution/Solution";
import HL from "../components/Highlights";
import { Banner } from "../components/Banner/Banner";
import SEO from "../components/SEO/SEO";
import { LocalBusinessSchema, WebSiteSchema, FAQSchema } from "../components/SEO/StructuredData";
import FaqSectionFaq1 from "../components/faq/FaqSectionFaq1";
import { generalFaqs } from "../data/faqs";


export default function IndexPage() {
  return (
    <>
      <SEO
        title="Facials & Skin Care in Midland, TX | Carolina Skin Centre"
        description="Professional skincare & facial treatments in Midland, TX. Esthetician near me for facials, skin care facials, and spa and facial services including HydraFacials, Nano-Needling, dermaplaning & more. Serving Midland, Odessa & West Texas. 18+ years experience."
        url="/"
      />
      <LocalBusinessSchema />
      <WebSiteSchema />
      <FAQSchema faqs={generalFaqs} />
      <main className="overflow-visible min-h-screen">
        <div className="header sticky top-0 z-50">
          <Header showBookButton={false} />
        </div>
        <div className="parent-page min-h-screen overflow-visible grid grid-cols-1">
          <div className="col-span-1">
            <Hero />
          </div>
          <div className="col-span-1 min-h-screen">
            <Solutions />
          </div>
          <div className="col-span-1">
            <Services />
          </div>
          <div className="col-span-1">
            <FacialsIntro />
          </div>
          <div className="col-span-1">
            <BeforeAfter />
          </div>
          <div className="col-span-1">
            <SingleReviewCarousel />
          </div>
          <div className="col-span-1">
            <HL />
          </div>
          <div className="col-span-1">
            <Banner />
          </div>
          <div className="col-span-1">
            <VideoBooking />
          </div>
          <div className="col-span-1">
            <BrandsSection />
          </div>
          <div className="col-span-1">
            <FaqSectionFaq1 faqs={generalFaqs} />
          </div>
          <div className="col-span-1">
            <ContactSection />
          </div>
        </div>
        <div className="footer">
          <Footer />
        </div>
      </main>
    </>
  );
}
