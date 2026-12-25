// components/AboutPage/CTASection.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../components/ui/Container";

gsap.registerPlugin(ScrollTrigger);

const CTASection = () => {
  const pinContainerRef = useRef(null);
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    let tl;
    const ctx = gsap.context(() => {
      // Clean pin container to eliminate padding/margin discrepancies on unpin
      const pinTarget = pinContainerRef.current || sectionRef.current;

      // 🔥 MAIN SCROLL ANIMATION
      tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinTarget,
          pin: pinTarget,
          start: "top top",
          end: "+=600", // control animation length
          scrub: 0.5, // smooth damping without lag past unpin
          fastScrollEnd: true,
          anticipatePin: 1,
          pinSpacing: true,
          invalidateOnRefresh: true,
          onLeave: () => {
            if (tl) tl.progress(1);
          },
          onEnterBack: () => {
            if (tl) tl.progress(1);
          },
        },
      });

      // 🔥 PANEL OPEN EFFECT
      tl.fromTo(
        wrapperRef.current,
        {
          scale: 0.75,
          borderRadius: "2rem",
          opacity: 1,
        },
        {
          scale: 1,
          borderRadius: "0.75rem",
          opacity: 1,
          ease: "none",
        }
      );

      // 🔥 CONTENT REVEAL
      tl.fromTo(
        contentRef.current,
        {
          y: 100,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          ease: "none",
        },
        "<0.3"
      );

      // 🔥 BUTTON HOVER (SUBTLE SCALE)
      const btn = buttonRef.current;
      if (btn) {
        const enter = () => {
          gsap.to(btn, {
            scale: 1.05,
            duration: 0.2,
            ease: "power2.out",
          });
        };

        const leave = () => {
          gsap.to(btn, {
            scale: 1,
            duration: 0.2,
            ease: "power2.out",
          });
        };

        btn.addEventListener("mouseenter", enter);
        btn.addEventListener("mouseleave", leave);

        return () => {
          btn.removeEventListener("mouseenter", enter);
          btn.removeEventListener("mouseleave", leave);
        };
      }
    }, pinContainerRef);

    // Refresh ScrollTrigger after fonts, images, and layout settle
    const refresh = () => ScrollTrigger.refresh();
    const refreshIfNoHash = () => {
      if (!window.location.hash) {
        ScrollTrigger.refresh();
      }
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refreshIfNoHash);
    }
    window.addEventListener("load", refreshIfNoHash);

    const timer1 = setTimeout(refresh, 100);
    const timer2 = setTimeout(refreshIfNoHash, 500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      window.removeEventListener("load", refreshIfNoHash);
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={pinContainerRef}
      className="w-full relative"
      style={{ overflowAnchor: "none" }}
    >
      <section ref={sectionRef} className="overflow-hidden py-10 md:py-16">
        <Container>
          {/* 🔥 OPENING PANEL */}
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
                    Let's Start Talk
                  </h2>
                </div>

                {/* BUTTON */}
                <a
                  ref={buttonRef}
                  href="/contact"
                  className="inline-block group mt-6"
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
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default CTASection;
