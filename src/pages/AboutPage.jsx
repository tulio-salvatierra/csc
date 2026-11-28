import AboutPage from "../components/AboutUs";
import FaqSectionFaq1 from "../components/faq/FaqSectionFaq1";
import FloatingCallbutton from "../components/floatingCallButton";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { PAGE_SEO } from "../data/seoMeta";
import SEO from "../components/SEO/SEO";
import { BreadcrumbSchema, PersonSchema, FAQSchema } from "../components/SEO/StructuredData";
import { generalFaqs } from "../data/faqs";

// Carolina's profile data for PersonSchema
const carolinaProfile = {
  name: "Carolina Alcalá",
  jobTitle: "Licensed Esthetician & Owner",
  description: "Carolina Alcalá is a licensed esthetician with over 18 years in professional skincare. She combines European and naturopathic techniques with advanced medispa procedures to deliver personalized treatments that enhance and maintain skin health.",
  expertise: [
    "European Skincare Techniques",
    "Naturopathic Skincare",
    "HydraFacial Treatments",
    "Nano-Needling",
    "Lash Tinting",
    "Anti aging Treatments",
    "Dermaplaning",
    "Skin Analysis and Consultation",
  ],
};

export default function About() {
  return (
    <>
      <SEO
        title={PAGE_SEO["/about"].title}
        description={PAGE_SEO["/about"].description}
        url="/about"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" },
        ]}
      />
      <PersonSchema person={carolinaProfile} />
      <FAQSchema faqs={generalFaqs} />
      <main className="parent-page">
        <div className="header">
          <Header />
        </div>
        <div className="content">
          <AboutPage />
          <FaqSectionFaq1 faqs={generalFaqs} />
        </div>
        <div className="footer">
          <Footer />
        </div>
      </main>
      <FloatingCallbutton />
    </>
  );
}
