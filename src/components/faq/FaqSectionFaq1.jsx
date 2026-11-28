import { TELEPHONE } from "../../constants";
import { useRef } from "react";
import { useFadeInAnimation } from "../../hooks/useFadeInAnimation";
import { generalFaqs } from "../../data/faqs";

import BookingButton from "../BookingButton/BookingButton";

/**
 * Visible FAQ list. Pass the same array to <FAQSchema> on the page so the
 * structured data matches what visitors (and crawlers) can read.
 */
export default function FaqSectionFaq1({ faqs = generalFaqs }) {
  const fadeRefs = useRef([]);
  fadeRefs.current = [];
  const addToRefs = el => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };
  useFadeInAnimation(fadeRefs, {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.2,
    start: "top 90%"
  });
  return (
    <>
      <section className="py-24 bg-gray-100 grid place-items-center" ref={addToRefs} aria-labelledby="faq-heading">
        <div className="container">
          <div className="max-w-5xl mx-auto text-center mb-20">
            <h2 id="faq-heading" style={{ fontFamily: "Grapevine", textTransform: "uppercase" }} className="fs-1 mb-6 leading-relaxed text-center px-xl-12 font-heading">
              FAQ
            </h2>
          </div>
          <div className="row mb-20 mb-xl-24 flex flex-wrap">
            {faqs.map((faq) => (
              <div key={faq.question} className="w-full md:w-1/2 px-4 mb-8" ref={addToRefs}>
                <div className="bg-white py-12 px-6 md:px-16 h-full">
                  <h3 className="leading-relaxed mb-5 font-heading">
                    {faq.question}
                  </h3>
                  <p className="text-gray-500 leading-relaxed mb-0">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center flex flex-col items-center justify-center" ref={addToRefs}>
            <h2 style={{ fontFamily: "Grapevine", textTransform: "uppercase" }} className="mb-4 text-4xl font-heading text-center">
              Have more questions?
            </h2>
            <p className="mb-8 leading-relaxed text-gray-500 text-center">
              Can’t find the answer you’re looking for? Please send me a
              message.
            </p>
            <BookingButton href={`${TELEPHONE}`} label="Get in Touch" />
          </div>
        </div>
      </section>
    </>
  );
}
