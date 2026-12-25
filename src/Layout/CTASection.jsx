// components/AboutPage/CTASection.jsx
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "top 35%",
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        wrapperRef.current,
        {
          scale: 0.88,
          borderRadius: "2rem",
        },
        {
          scale: 1,
          borderRadius: "1rem",
          ease: "none",
        }
      );

      tl.fromTo(
        contentRef.current,
        {
          y: 36,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          ease: "none",
        },
        0.15
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full overflow-hidden py-10 md:py-16"
      style={{ overflowAnchor: "none" }}
    >
      <Container>
        {/* Expanding CTA Panel */}
        <div
          ref={wrapperRef}
          className="bg-black rounded-[2rem] shadow-2xl will-change-transform overflow-hidden"
          style={{ transformOrigin: "center center" }}
        >
          <div
            ref={contentRef}
            className="mx-auto text-center p-8 md:p-12 lg:p-16"
          >
            <div className="flex flex-col items-center gap-8">
              {/* TEXT */}
              <div className="space-y-4">
                <h6 className="text-white/90 text-lg md:text-xl font-semibold tracking-wide">
                  Have a project in mind? Just let us know!
                </h6>
                <h2 className="text-white hero-heading">
                  Let&apos;s Start Talk
                </h2>
              </div>

              {/* BUTTON */}
              <Link
                to="/contact"
                className="inline-block group mt-6 transition-transform duration-200 hover:scale-105"
              >
                <div className="flex items-center space-x-4 bg-white text-gray-900 px-6 md:px-8 py-3 md:py-4 rounded-full shadow-xl transition-all duration-300">
                  <span className="relative overflow-hidden h-6">
                    <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                      Get in Touch
                    </span>
                    <span className="block absolute top-full left-0 transition-transform duration-300 group-hover:top-0">
                      Get in Touch
                    </span>
                  </span>

                  <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center overflow-hidden">
                    <div className="relative w-5 h-5">
                      <svg
                        className="absolute top-0 left-0 transition-transform duration-300 group-hover:-translate-x-7"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="white"
                      >
                        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                      </svg>
                      <svg
                        className="absolute top-0 left-full transition-transform duration-300 group-hover:left-0"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="white"
                      >
                        <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;
