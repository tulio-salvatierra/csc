import { Link } from "react-router-dom";

/**
 * Homepage section that says plainly what the studio does and where:
 * facials in Midland, TX. Links to the two facial service pages.
 * Copy uses only claims already on the site (18+ years, service area,
 * what a facial and a HydraFacial include).
 */
export default function FacialsIntro() {
  return (
    <section
      aria-labelledby="facials-intro-heading"
      className="px-4 py-20 flex justify-center"
    >
      <div className="max-w-3xl text-left">
        <h2 id="facials-intro-heading" className="mb-6 text-center">
          Facials in Midland, TX
        </h2>
        <p className="mb-5 text-muted">
          Every facial I give starts with a conversation about your skin. Dry,
          oily, sensitive or acne-prone, different skin types need different
          care, so I choose products and techniques around what your skin needs
          that day instead of following the same routine for everyone.
        </p>
        <p className="mb-5 text-muted">
          A customized facial cleanses, exfoliates and, when appropriate,
          extracts, followed by massage, a mask and serums selected for you. If
          you would like a deeper clean with extra hydration, a HydraFacial
          combines cleansing, exfoliation, extractions and hydration in one
          treatment. Either way, you leave with clean, refreshed skin, a healthy
          glow and simple skin care advice for home.
        </p>
        <p className="mb-8 text-muted">
          I have cared for skin for over 18 years, and I welcome clients from
          Midland, Odessa and across the Permian Basin to my studio on W Wadley
          Ave.
        </p>
        <div className="flex flex-wrap gap-6 justify-center">
          <Link to="/services/facials-midland-tx" className="underline underline-offset-4">
            Customized facials in Midland
          </Link>
          <Link to="/services/hydrafacial-midland-tx" className="underline underline-offset-4">
            HydraFacial in Midland
          </Link>
        </div>
      </div>
    </section>
  );
}
