import "./../../App.css";
import Caro from "./../../assets/images/about/carolina.jpg";
import { useFadeInAnimation } from "./../../hooks/useFadeInAnimation";
import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const fadeRefs = useRef([]);
  const sectionRef = useRef(null);
  const teamImageRef = useRef(null);

  fadeRefs.current = [];
  const addToRefs = (el) => {
    if (el && !fadeRefs.current.includes(el)) {
      fadeRefs.current.push(el);
    }
  };
  useFadeInAnimation(fadeRefs);

  // Parallax effect for background
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(section, {
        backgroundPositionY: "30%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  // Parallax effect for team image
  useEffect(() => {
    const image = teamImageRef.current;
    if (!image) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: -10, scale: 1.1 },
        {
          yPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: image.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* My Story Section */}
      <section ref={sectionRef} className="mb-20 flex items-center justify-center">
        <div className="bg-about grid place-items-center w-full p-6">
          <h1 ref={addToRefs} style={{ textTransform: "uppercase" }} className="mb-3 text-white text-5xl sm:text-7xl mt-28">
            My Story
          </h1>
          <p ref={addToRefs} className="glass-panel w-full md:w-1/2 font-light p-4 mt-4">
            I battled acne in my late teens and early twenties, which shook my
            confidence. After seeing real results from professional skin care treatments and facials,
            I felt renewed and inspired to help others achieve that same boost.
            I’m dedicated to delivering personalized skincare
            so every client can feel confident and supported
            on their unique journey.
          </p>
        </div>
      </section>

      {/* About Me Section */}
      <section ref={addToRefs} className="mb-20 mx-6">
        <h2 style={{ fontFamily: "Grapevine", textTransform: "uppercase" }} className="mb-3 text-4xl font-bold">About me</h2>
        <div className="flex flex-wrap gap-4 justify-center mt-10">
          {teamMembers.map((member) => (
            <div
              ref={addToRefs}
              className="w-full md:w-2/3 lg:w-2/3"
              key={member.name}
            >
              <div className="bg-white rounded-lg shadow-md text-center h-full">
                <div className="bg-transparent overflow-hidden">
                  <img
                    ref={teamImageRef}
                    src={member.image}
                    alt={member.name}
                    className="mx-auto will-change-transform"
                  loading="lazy"
                  decoding="async"
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <div className="p-6 text-center">
                  <h5 className="font-semibold text-2xl" style={{ fontFamily: "Grapevine", textTransform: "uppercase", letterSpacing: "0.05em" }}> {member.name}</h5>
                  <p className="text-gray-500 text-center">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & credentials: facts only (see docs/clients/carolina-skin-centre/ai-visibility.md for what still needs Carolina's confirmation) */}
      <section ref={addToRefs} className="mb-20 mx-6" aria-labelledby="credentials-heading">
        <h2 id="credentials-heading" style={{ fontFamily: "Grapevine", textTransform: "uppercase" }} className="mb-6 text-4xl font-bold text-center">Experience &amp; credentials</h2>
        <dl className="mx-auto w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {credentials.map((item) => (
            <div key={item.label} className="bg-white rounded-lg shadow-md p-6">
              <dt className="font-semibold mb-2">{item.label}</dt>
              <dd className="text-gray-500 m-0">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* My Mission Section */}
      <section ref={addToRefs} className="mb-20 mt-10 mx-6 content-center">
        <h2 style={{ fontFamily: "Grapevine", textTransform: "uppercase" }} className="text-4xl font-bold mb-3 text-center">My Mission</h2>
        <blockquote className="border-l-4 border-gray-300 pl-3 mx-auto sm:w-1/2 w-full">
          <p className="text-gray-500">
            "My mission is to enhance your natural beauty and boost your
            confidence by providing personalized, results driven skincare
            treatments and luxurious beauty services. From rejuvenating facials
            to advanced HydraFacial treatments, I am dedicated to helping you look
            and feel your best."
          </p>
        </blockquote>
      </section>
    </>
  );
}

const teamMembers = [
  {
    name: "Carolina Alcalá",
    role: "CEO & Founder",
    image: Caro,
  },
];

// Only facts already published on the site. Add license details, training
// and certifications here once Carolina confirms them.
const credentials = [
  { label: "Role", value: "Licensed esthetician, founder and owner of Carolina Skin Centre in Midland, Texas" },
  { label: "Experience", value: "More than 18 years in professional skincare and facials" },
  { label: "Approach", value: "European and naturopathic skincare techniques combined with advanced medispa procedures" },
  { label: "Treatments", value: "HydraFacial, customized facials, Nano-Needling, dermaplaning and lash tinting" },
  { label: "Professional brands", value: "HydraFacial and GLO Skin Beauty" },
  { label: "Studio", value: "705 W Wadley Ave Suite 23, Midland, TX 79705, serving Midland, Odessa and the Permian Basin" },
];
