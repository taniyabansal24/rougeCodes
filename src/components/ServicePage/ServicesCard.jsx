import React, { useRef, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../ui/Container";
import { SERVICES_DATA } from "../../data/services";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const ServicesCard = () => {
  const sectionRef = useRef(null);
  const wrapperRef = useRef(null);
  const itemsRef = useRef([]);
  const pinTriggerRef = useRef(null);
  const [activeAccordion, setActiveAccordion] = useState(null);
  const { hash, key } = useLocation();

  const toggleAccordion = (serviceIdx, itemIdx) => {
    const key = `${serviceIdx}-${itemIdx}`;
    setActiveAccordion((prev) => (prev === key ? null : key));
  };

  // Scroll to the exact service card when navigated with #<service-id>
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const serviceIdx = SERVICES_DATA.findIndex((s) => s.id === id);
    if (serviceIdx === -1) return;

    let raf1 = 0;
    let raf2 = 0;
    raf1 = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      raf2 = requestAnimationFrame(() => {
        if (window.innerWidth < 768) {
          const el = document.getElementById(id);
          if (el) {
            const targetTop = el.getBoundingClientRect().top + window.scrollY;
            window.scrollTo({ top: targetTop, behavior: "auto" });
            ScrollTrigger.update();
          }
          return;
        }

        const st = pinTriggerRef.current;
        if (st) {
          const progress = serviceIdx / SERVICES_DATA.length;
          const targetY = st.start + (st.end - st.start) * progress;
          window.scrollTo({ top: targetY, behavior: "auto" });
          ScrollTrigger.update();
        } else if (sectionRef.current) {
          const targetTop =
            sectionRef.current.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: targetTop, behavior: "auto" });
          ScrollTrigger.update();
        }
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [hash, key]);

  // Restore original GSAP ScrollTrigger pinned card-stack animation on desktop/tablet
  useEffect(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    const items = itemsRef.current.filter(Boolean);

    if (!section || !wrapper || items.length === 0) return;

    const setHeaderHidden = (hidden) => {
      window.dispatchEvent(
        new CustomEvent("rougecodes:header-visibility", { detail: { hidden } }),
      );
    };

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Initial states - set all items except first to be hidden below
      items.forEach((item, index) => {
        if (index !== 0) {
          gsap.set(item, { yPercent: 100 });
        }
      });

      // Create timeline with ScrollTrigger
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          start: "top top",
          end: () => `+=${items.length * 100}%`,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "none" },
      });

      pinTriggerRef.current = timeline.scrollTrigger;

      // Hide fixed header while the full-height card deck approaches and stays pinned
      ScrollTrigger.create({
        trigger: timeline.scrollTrigger.spacer || section,
        start: "top 96px",
        end: "bottom 96px",
        invalidateOnRefresh: true,
        onEnter: () => setHeaderHidden(true),
        onLeave: () => setHeaderHidden(false),
        onEnterBack: () => setHeaderHidden(true),
        onLeaveBack: () => setHeaderHidden(false),
      });

      // Animate each card
      items.forEach((item, index) => {
        timeline.to(item, {
          scale: 0.95,
          borderRadius: "20px",
        });

        if (items[index + 1]) {
          timeline.to(
            items[index + 1],
            {
              yPercent: 0,
            },
            "<",
          );
        }
      });
    });

    return () => {
      pinTriggerRef.current = null;
      setHeaderHidden(false);
      mm.revert();
    };
  }, []);

  return (
    <section
      className="w-full"
      aria-labelledby="services-cards-title"
    >
      {/* Header Section */}
      <Container size="sm" className="pb-10 md:pb-14 text-center">
        <span className="badge text-accent mb-3 inline-block">
          What We Do
        </span>
        <h1 id="services-cards-title" className="section-heading text-high mb-4">
          Services we provide
        </h1>
        <p className="subheading text-mid">
          Scroll down to explore our seven core technology and product engineering disciplines.
        </p>
      </Container>

      {/* Scroll Section with full-height, full-width pinned cards on md+, natural stack on mobile */}
      <div
        ref={sectionRef}
        className="w-full px-2 sm:px-3 md:h-[max(100vh,41rem)] md:p-0"
      >
        <div
          ref={wrapperRef}
          className="relative flex flex-col gap-5 md:block md:h-full md:w-full md:overflow-hidden"
        >
          {SERVICES_DATA.map((service, serviceIdx) => (
            <article
              key={service.id}
              id={service.id}
              ref={(el) => (itemsRef.current[serviceIdx] = el)}
              className="relative md:absolute md:inset-0 grid w-full md:h-full grid-rows-[minmax(0,1fr)] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d0c] shadow-2xl will-change-transform"
            >
              {/* Background Visual Layer */}
              <div
                className="pointer-events-none relative z-0 col-start-1 row-start-1 h-full w-full overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="h-full w-full bg-cover bg-center opacity-55 md:ml-auto md:w-[75%] md:bg-right md:opacity-100"
                  style={{ backgroundImage: `url(${service.image})` }}
                />
              </div>

              {/* Contrast Overlay */}
              <div
                className="pointer-events-none relative z-[1] col-start-1 row-start-1 h-full w-full"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, #0b0d0c 0%, #0b0d0c 36%, rgba(11,13,12,0.88) 52%, rgba(11,13,12,0.28) 76%, rgba(11,13,12,0.12) 100%)",
                }}
                aria-hidden="true"
              />
              {/* Extra mobile contrast layer */}
              <div
                className="pointer-events-none relative z-[1] col-start-1 row-start-1 h-full w-full bg-[#0b0d0c]/55 md:hidden"
                aria-hidden="true"
              />

              {/* Foreground Content Layer */}
              <div className="relative z-[2] col-start-1 row-start-1 flex w-full max-w-[640px] flex-col justify-center p-6 sm:p-8 lg:px-14 lg:py-10">
                <div>
                  {/* Number Badge & Subtitle */}
                  <div className="mb-3.5 flex items-center gap-3.5 sm:mb-4">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold sm:h-11 sm:w-11 sm:text-base"
                      style={{
                        backgroundColor:
                          "color-mix(in srgb, var(--accent) 18%, transparent)",
                        border:
                          "1px solid color-mix(in srgb, var(--accent) 48%, transparent)",
                        color: "var(--accent)",
                      }}
                    >
                      {service.index}
                    </div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#8ba888]">
                      {service.subtitle}
                    </span>
                  </div>

                  {/* Service Heading */}
                  <h2 className="card-title text-accent mb-2.5 sm:mb-3">
                    {service.title}
                  </h2>

                  {/* Service Description */}
                  <p className="mb-4 max-w-[560px] text-sm leading-relaxed text-white/90 sm:mb-5 sm:text-[0.95rem]">
                    {service.pageDescription}
                  </p>

                  {/* Sub-Services Accordion */}
                  <div className="w-full max-w-[560px]">
                    {service.accordionItems.map((item, itemIdx) => {
                      const isOpen =
                        activeAccordion === `${serviceIdx}-${itemIdx}`;
                      return (
                        <div
                          key={itemIdx}
                          className="border-b border-white/12"
                        >
                          <button
                            type="button"
                            className="flex w-full cursor-pointer items-center justify-between gap-4 py-2.5 text-left group sm:py-3"
                            onClick={() => toggleAccordion(serviceIdx, itemIdx)}
                            aria-expanded={isOpen}
                          >
                            <span className="text-sm font-medium text-white transition-colors duration-200 group-hover:text-[#8ba888] sm:text-[0.95rem]">
                              {item.question}
                            </span>
                            <svg
                              className={`h-4 w-4 shrink-0 transition-transform duration-300 sm:h-5 sm:w-5 ${isOpen ? "rotate-45" : "rotate-0"
                                }`}
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M12 5v14M5 12h14"
                                stroke="#8ba888"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                            </svg>
                          </button>
                          <div
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                              }`}
                          >
                            <div className="overflow-hidden">
                              <p className="pb-3 text-sm leading-relaxed text-[#b9bfc4]">
                                {item.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Card Footer & CTA */}
                <div className="pt-6 sm:pt-7 max-w-[560px]">
                  <p className="text-xs leading-relaxed text-[#9ca3af] sm:text-sm">
                    {service.closingNote}
                  </p>
                  <Link
                    to="/contact"
                    className="group mt-3 inline-block sm:mt-4"
                  >
                    <div className="flex items-center space-x-3.5 rounded-full bg-white px-6 py-3 text-sm font-medium text-gray-900 shadow-xl transition-all duration-300 hover:bg-[#8ba888] hover:text-white sm:px-7 sm:py-3.5 sm:text-[0.95rem]">
                      <span className="relative h-5 overflow-hidden sm:h-6">
                        <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                          Get in Touch
                        </span>
                        <span className="block absolute left-0 top-full transition-transform duration-300 group-hover:top-0">
                          Get in Touch
                        </span>
                      </span>

                      <div className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-gray-900 sm:h-8 sm:w-8">
                        <div className="relative h-4 w-4 sm:h-5 sm:w-5">
                          <svg
                            className="absolute left-0 top-0 transition-transform duration-300 group-hover:-translate-x-7"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="white"
                          >
                            <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z" />
                          </svg>
                          <svg
                            className="absolute left-full top-0 transition-transform duration-300 group-hover:left-0"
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCard;
