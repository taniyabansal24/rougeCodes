import React, { useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  WebArt,
  MobileArt,
  IoTArt,
  EmbeddedArt,
  MvpArt,
  wireframeStyles,
} from "./ServicesBento";

const services = [
  {
    id: "web",
    index: "01",
    title: "Web Application Development",
    subtitle: "Customer-Facing Platforms & SaaS",
    description:
      "Fast, secure web platforms — from customer-facing products and SaaS to internal tools, client portals and high-performance dashboards.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    features: [
      "React / Next.js",
      "Node.js",
      "Python",
      "Cloud Architecture",
      "REST & GraphQL APIs",
    ],
    color: "#357f20",
    Art: WebArt,
    dark: false,
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile Application Development",
    subtitle: "Native iOS & Android Experiences",
    description:
      "iOS and Android apps that feel native, perform smoothly and connect cleanly to your back-end with companion device connectivity.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    features: [
      "React Native",
      "iOS & Android",
      "Offline Sync",
      "Hardware Connectivity",
      "App Store Release",
    ],
    color: "#357f20",
    Art: MobileArt,
    dark: false,
  },
  {
    id: "iot",
    index: "03",
    title: "IoT Product Design & Prototyping",
    subtitle: "Hardware, Cloud & App as One System",
    description:
      "Connected devices from concept to working prototype — hardware, connectivity, cloud infrastructure and companion apps designed as one unified system.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    features: [
      "Concept & Feasibility",
      "Hardware Prototypes",
      "Device-to-Cloud",
      "Telemetry Dashboards",
      "Field Testing",
    ],
    color: "#357f20",
    Art: IoTArt,
    dark: false,
  },
  {
    id: "embedded",
    index: "04",
    title: "Embedded Systems Development",
    subtitle: "Firmware for Real-World Constraints",
    description:
      "Reliable firmware and low-level software for microcontroller-based products, built for real-world hardware, power and thermal constraints.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
      </svg>
    ),
    features: [
      "Microcontroller Firmware",
      "RTOS & Bare Metal",
      "Low-Power Architecture",
      "Custom PCB Bring-up",
      "Industrial Protocols",
    ],
    color: "#357f20",
    Art: EmbeddedArt,
    dark: false,
  },
  {
    id: "mvp",
    index: "05",
    title: "MVP Development",
    subtitle: "Fast, Focused Market Validation",
    description:
      "Turn your idea into a focused, market-ready first version — built lean to validate fast, attract early adopters, and ready to evolve cleanly.",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    features: [
      "Product Strategy",
      "Rapid Prototyping",
      "Agile Sprints",
      "Market Validation",
      "Scalable Foundation",
    ],
    color: "#6cbd4a",
    Art: MvpArt,
    dark: true,
  },
];

const Services = () => {
  const stackRef = useRef(null);
  const cardsRef = useRef([]);
  const stackDataRef = useRef({
    marginY: 20,
    cardTop: 0,
    cardHeight: 0,
    elementHeight: 0,
    windowHeight: 0,
    scrolling: false,
    scrollingFn: null,
  });

  const getIntegerFromProperty = useCallback((value) => {
    const node = document.createElement("div");
    node.setAttribute(
      "style",
      `opacity:0; visibility:hidden; position:absolute; height:${value}`,
    );
    stackRef.current.appendChild(node);
    const intValue = parseInt(
      getComputedStyle(node).getPropertyValue("height"),
    );
    stackRef.current.removeChild(node);
    return intValue;
  }, []);

  const setStackCards = useCallback(() => {
    if (!stackRef.current || !cardsRef.current.length) return;

    const data = stackDataRef.current;

    const marginYValue =
      getComputedStyle(stackRef.current)
        .getPropertyValue("--stack-cards-gap")
        .trim() || "20px";
    data.marginY = getIntegerFromProperty(marginYValue);

    data.elementHeight = stackRef.current.offsetHeight;

    const firstCard = cardsRef.current[0];
    if (firstCard) {
      const cardStyle = getComputedStyle(firstCard);
      data.cardTop = Math.floor(parseFloat(cardStyle.getPropertyValue("top")));
      data.cardHeight = Math.floor(firstCard.offsetHeight);
    }

    data.windowHeight = window.innerHeight;

    if (isNaN(data.marginY)) {
      stackRef.current.style.paddingBottom = "0px";
    } else {
      stackRef.current.style.paddingBottom = `${data.marginY * (cardsRef.current.length - 1)}px`;
    }

    cardsRef.current.forEach((card, index) => {
      if (card) {
        if (isNaN(data.marginY)) {
          card.style.transform = "none";
        } else {
          card.style.transform = `translateY(${data.marginY * index}px)`;
        }
      }
    });
  }, [getIntegerFromProperty]);

  const animateStackCards = useCallback(() => {
    const data = stackDataRef.current;

    if (isNaN(data.marginY) || !stackRef.current) {
      data.scrolling = false;
      return;
    }

    const top = stackRef.current.getBoundingClientRect().top;

    if (
      data.cardTop -
        top +
        data.windowHeight -
        data.elementHeight -
        data.cardHeight +
        data.marginY +
        data.marginY * cardsRef.current.length >
      0
    ) {
      data.scrolling = false;
      return;
    }

    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      const scrolling =
        data.cardTop - top - index * (data.cardHeight + data.marginY);

      if (scrolling > 0) {
        const scaling =
          index === cardsRef.current.length - 1
            ? 1
            : (data.cardHeight - scrolling * 0.05) / data.cardHeight;

        card.style.transform = `translateY(${data.marginY * index}px) scale(${scaling})`;
        card.style.opacity = scaling;
      } else {
        card.style.transform = `translateY(${data.marginY * index}px)`;
        card.style.opacity = 1;
      }
    });

    data.scrolling = false;
  }, []);

  const stackCardsScrolling = useCallback(() => {
    const data = stackDataRef.current;
    if (data.scrolling) return;

    data.scrolling = true;
    window.requestAnimationFrame(animateStackCards);
  }, [animateStackCards]);

  const stackCardsCallback = useCallback(
    (entries) => {
      const data = stackDataRef.current;

      if (entries[0].isIntersecting) {
        if (data.scrollingFn) return;

        data.scrollingFn = stackCardsScrolling;
        window.addEventListener("scroll", data.scrollingFn);
      } else {
        if (!data.scrollingFn) return;

        window.removeEventListener("scroll", data.scrollingFn);
        data.scrollingFn = null;
      }
    },
    [stackCardsScrolling],
  );

  useEffect(() => {
    if (!stackRef.current) return;

    const intersectionObserverSupported =
      "IntersectionObserver" in window &&
      "IntersectionObserverEntry" in window &&
      "intersectionRatio" in window.IntersectionObserverEntry.prototype;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!intersectionObserverSupported || reducedMotion) return;

    cardsRef.current = Array.from(stackRef.current.children);
    setStackCards();

    const observer = new IntersectionObserver(stackCardsCallback, {
      threshold: [0, 1],
    });
    observer.observe(stackRef.current);

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setStackCards();
        if (stackDataRef.current.scrollingFn) {
          stackDataRef.current.scrollingFn();
        }
      }, 500);
    };

    let resizeTimeout;
    window.addEventListener("resize", handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      if (stackDataRef.current.scrollingFn) {
        window.removeEventListener("scroll", stackDataRef.current.scrollingFn);
      }
    };
  }, [setStackCards, stackCardsCallback]);

  return (
    <section
      id="services-stack"
      className="section relative py-20 md:py-28 bg-[#fbfcfb]"
      aria-labelledby="services-stack-title"
    >
      {/* Wireframe Dynamic Scoped Keyframes */}
      <style dangerouslySetInnerHTML={{ __html: wireframeStyles }} />

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .stack-cards {
          --stack-cards-gap: 24px;
        }

        .stack-cards__item {
          position: -webkit-sticky;
          position: sticky;
          top: 6.5rem;
          height: auto;
          min-height: 480px;
          transition: transform 0.25s ease-out, opacity 0.25s ease-out;
        }

        @media (min-width: 768px) {
          .stack-cards__item {
            min-height: 440px;
          }
        }
      `,
        }}
      />

      {/* Header Section */}
      <div className="container mx-auto px-4 mb-14 md:mb-18 max-w-3xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-3 mb-3">
          <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-[#5b636b] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#357f20] ring-4 ring-[#357f20]/15" />
            What we do
          </div>
          <span className="inline-flex items-center rounded-full bg-[#357f20]/10 px-2.5 py-0.5 text-[0.7rem] font-mono font-medium text-[#357f20] border border-[#357f20]/20">
            Variant 2 · Stacking Cards
          </span>
        </div>
        <h2
          id="services-stack-title"
          className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#15191c]"
        >
          Services we provide
        </h2>
        <p className="mt-4 text-base sm:text-lg text-[#5b636b] leading-relaxed max-w-2xl mx-auto">
          Scroll down to explore our five core engineering disciplines stacked in interactive cards.
        </p>
      </div>

      {/* Stacking Cards Container */}
      <div className="container mx-auto px-4 max-w-6xl">
        <ul
          ref={stackRef}
          className="stack-cards relative"
          style={{ "--stack-cards-gap": "24px" }}
        >
          {services.map((service, index) => {
            const WireframeArt = service.Art;
            const dark = service.dark;

            return (
              <li
                key={service.id}
                className={`stack-cards__item sticky rounded-2xl overflow-hidden transition-all duration-200 ease-out will-change-transform opacity-100 ${
                  dark
                    ? "border border-white/10 bg-[#0d1012] text-white shadow-2xl"
                    : "border border-black/10 bg-white text-[#15191c] shadow-lg"
                }`}
                style={{
                  transformOrigin: "center top",
                  marginTop: index > 0 ? "-24px" : "0",
                }}
              >
                <div className="grid md:grid-cols-12 h-full">
                  {/* Left side - Content (7 cols on md) */}
                  <div className="p-8 md:p-10 lg:p-12 md:col-span-7 flex flex-col justify-between">
                    <div className="space-y-6">
                      {/* Top meta: Index & Icon */}
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs uppercase tracking-wider font-medium ${
                            dark ? "text-[#b9bfc4]" : "text-[#8a9299]"
                          }`}
                        >
                          {service.index} / 05
                        </span>
                        <div
                          className={`p-2.5 rounded-xl border ${
                            dark
                              ? "bg-white/5 border-white/10 text-[#6cbd4a]"
                              : "bg-[#357f20]/5 border-[#357f20]/15 text-[#357f20]"
                          }`}
                        >
                          {service.icon}
                        </div>
                      </div>

                      {/* Title & Subtitle */}
                      <div>
                        <h3
                          className={`text-2xl sm:text-3xl font-semibold tracking-[-0.02em] ${
                            dark ? "text-white" : "text-[#15191c]"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p
                          className={`mt-1 text-sm font-medium ${
                            dark ? "text-[#6cbd4a]" : "text-[#357f20]"
                          }`}
                        >
                          {service.subtitle}
                        </p>
                      </div>

                      {/* Description */}
                      <p
                        className={`text-[0.975rem] leading-relaxed ${
                          dark ? "text-[#b9bfc4]" : "text-[#5b636b]"
                        }`}
                      >
                        {service.description}
                      </p>

                      {/* Features / Tech Stack */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {service.features.map((feature, idx) => (
                          <span
                            key={idx}
                            className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                              dark
                                ? "bg-white/10 text-white/90 border border-white/10"
                                : "bg-[#357f20]/8 text-[#2c6e1a] border border-[#357f20]/15"
                            }`}
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA Button */}
                    <div className="pt-6 mt-auto">
                      <Link
                        to={`/services#${service.id}`}
                        className={`group inline-flex items-center gap-2.5 px-6 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                          dark
                            ? "bg-[#6cbd4a] text-[#0d1012] hover:bg-white hover:shadow-lg"
                            : "bg-[#15191c] text-white hover:bg-[#357f20] hover:shadow-lg"
                        }`}
                      >
                        <span>Explore service</span>
                        <svg
                          className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>

                  {/* Right side - Wireframe Showcase (5 cols on md) */}
                  <div
                    className={`relative md:col-span-5 flex items-center justify-center p-8 sm:p-10 border-t md:border-t-0 md:border-l overflow-hidden min-h-[260px] md:min-h-full ${
                      dark
                        ? "bg-[#080a0b] border-white/10 text-white/45"
                        : "bg-[#f8faf9] border-black/5 text-[#8a9299]"
                    }`}
                  >
                    {/* Subtle blueprint dot grid */}
                    <div
                      className="absolute inset-0 opacity-[0.04] pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(${
                          dark ? "#ffffff" : "#15191c"
                        } 1px, transparent 1px)`,
                        backgroundSize: "16px 16px",
                      }}
                      aria-hidden="true"
                    />

                    {/* Centered Wireframe Illustration */}
                    <div className="relative z-10 w-full max-w-[15rem] sm:max-w-[18rem] md:max-w-[21rem]">
                      {WireframeArt && <WireframeArt />}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Services;
