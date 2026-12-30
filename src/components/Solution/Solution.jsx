import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BOOKING_URL_2 } from "../../constants";
import "./Solution.css";
import CarolinaPhoto from "../../assets/images/solutions/carolina-treatment.webp";
import BookingButton from "../BookingButton";
import MaskedLines from "../MaskedLines/MaskedLines";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Solutions() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const imageRef = useRef(null);
  const imageContainerRef = useRef(null);

  // Parallax effect for image
  useEffect(() => {
    const image = imageRef.current;
    const container = imageContainerRef.current;
    if (!image || !container) return;

    const ctx = gsap.context(() => {
      gsap.set(image, { scale: 1.05 });
      gsap.fromTo(
        image,
        { yPercent: -2 },
        {
          yPercent: 2,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);

  // ✨ GSAP React hook version
  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", // 🔥 when section top hits 75% of viewport
          toggleActions: "play none none reset",
        },
      });

      tl.from(titleRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          textRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 1,
          },
          "-=0.8",
        )
        .from(
          imageRef.current,
          {
            scale: 1.05,
            opacity: 0,
            duration: 1,
          },
          "-=0.6",
        )
        .from(
          buttonRef.current,
          {
            y: 10,
            opacity: 0,
            duration: 0.5,
          },
          "-=0.4",
        );
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="p-4 mt-8 min-h-screen flex flex-col justify-center relative"
    >
      <div className="grid items-center justify-center text-center mt-20">
        <h2 ref={titleRef} className="mb-3">
          Meet Carolina
        </h2>

        <div className="grid sm:grid-cols-2 grid-cols-1 gap-4 text-center items-center">
          <div className="grid place-items-center text-left">
            <div ref={textRef}>
              <MaskedLines
                as="p"
                scrollStart={true}
                once={true}
                variant="lines"
                className="mb-6 text-muted text-left justify-center-safe w-100"
              >
                I’m Carolina, a licensed aesthetician with over 18 years of
                experience in skincare and facials. My personal journey with
                acne inspired me to pursue professional training at the Euro
                Institute of Skin Care in Seattle.
              </MaskedLines>
              <MaskedLines
                as="p"
                scrollStart={true}
                once={true}
                variant="lines"
                className="mb-10 text-muted text-left justify-center-safe w-100"
              >
                I combine European skincare techniques with advanced treatments
                to provide personalized care tailored to each client’s unique
                skin needs. My goal is to help you achieve healthier, balanced
                skin through professional treatments and individualized
                attention.
              </MaskedLines>
            </div>

            <div ref={buttonRef}>
              <BookingButton
                href={BOOKING_URL_2}
                label={"Book Your Experience"}
                variant="light"
                trackingSource="home:solution"
              />
            </div>
          </div>

          <div
            ref={imageContainerRef}
            className="grid place-items-center overflow-hidden rounded shadow-xl w-full max-w-md mx-auto aspect-[2/3]"
          >
            <img
              ref={imageRef}
              src={CarolinaPhoto}
              alt="Skincare treatment at Carolina Skin Centre in Midland, Texas"
              className="w-full h-full object-cover object-center will-change-transform"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
