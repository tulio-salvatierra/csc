import { useParams, Link } from "react-router-dom";
import NotFound from "./notFound";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactSection from "../components/contacts/ContactSectionContacts1";
import FloatingCallbutton from "../components/floatingCallButton";
import SEO from "../components/SEO/SEO";
import { BreadcrumbSchema, ArticleSchema } from "../components/SEO/StructuredData";
import BookingButton from "../components/BookingButton";
import services from "../components/blog/servicesPageCard";
import { getArticle } from "../data/articles";
import { BOOKING_URL_2 } from "../constants";
import "../App.css";

const formatDate = (iso) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default function ArticlePage() {
  const { articleSlug } = useParams();
  const article = getArticle(articleSlug);
  if (!article) return <NotFound />;

  const url = `/blog/${article.slug}`;
  const related = services.filter((s) => article.relatedServices.includes(s.slug));

  return (
    <>
      <SEO title={article.seoTitle} description={article.description} url={url} type="article" />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: article.title, url },
        ]}
      />
      <ArticleSchema article={article} />
      <main className="parent-page">
        <div className="header">
          <Header />
        </div>
        <div className="content">
          <article className="bg-white pt-32 pb-16">
            <div className="max-w-3xl mx-auto px-4 md:px-6">
              <header className="mb-10">
                <h1 className="text-3xl md:text-5xl leading-tight mb-4">{article.title}</h1>
                <p className="text-gray-500">
                  By {article.author}, licensed esthetician at Carolina Skin Centre in Midland, TX ·{" "}
                  <time dateTime={article.dateModified}>{formatDate(article.dateModified)}</time>
                </p>
              </header>
              <p className="text-lg text-gray-700 leading-relaxed mb-10 p-6 bg-gray-100 rounded-sm">{article.summary}</p>
              {article.sections.map((section) => (
                <section key={section.heading} className="mb-10">
                  <h2 className="text-2xl md:text-3xl mb-4">{section.heading}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 40)} className="text-gray-600 leading-relaxed mb-4">{p}</p>
                  ))}
                </section>
              ))}
              <aside className="mt-12 p-6 bg-gray-100 rounded-sm">
                <h2 className="text-xl mb-3">Treatments in this article</h2>
                <ul className="list-disc pl-5">
                  {related.map((s) => (
                    <li key={s.slug}>
                      <Link className="underline" to={`/services/${s.slug}`}>{s.name} in Midland, TX</Link>
                    </li>
                  ))}
                </ul>
              </aside>
              <div className="mt-10 text-center">
                <BookingButton href={BOOKING_URL_2} label={"Book Your Experience"} variant="light" trackingSource={`blog:${article.slug}`} />
              </div>
            </div>
          </article>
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
