import React, { useRef, useEffect, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const getOffsetInSection = (el, sectionEl) => {
  let top = 0;
  let cur = el;
  while (cur && cur !== sectionEl) {
    top += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return { top, height: el.offsetHeight, width: el.offsetWidth };
};

const VisionSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const headingGroupRef = useRef(null);
  const image1Ref = useRef(null);
  const image2Ref = useRef(null);
  const image3Ref = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const textLinesRef = useRef([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    // Collect all text elements to animate
    const allTextElements = [
      subtitleRef.current,
      ...textLinesRef.current,
      buttonRef.current,
    ].filter(Boolean);

    const positions = {
      initial: {
        left: { x: -240, y: 0, scale: 1 },
        center: { x: 0, y: 0, scale: 1 },
        right: { x: 240, y: 0, scale: 1 },
      },
      final: {
        left: { x: -380, y: -80, scale: 0.8 },
        center: { x: 0, y: 200, scale: 0.8 },
        right: { x: 380, y: -80, scale: 0.8 },
      },
    };

    const computePositions = () => {
      const img1 = image1Ref.current;
      const img2 = image2Ref.current;
      const img3 = image3Ref.current;
      const headingEl = headingGroupRef.current;
      const buttonEl = buttonRef.current;
      if (!img1 || !headingEl || !buttonEl) return;

      // Reset custom minHeight before measuring viewport baseline
      sectionEl.style.minHeight = "";

      const W = sectionEl.clientWidth;
      const H = window.innerHeight;
      const cardW = img1.offsetWidth || 256;
      const cardH = Math.max(
        img1.offsetHeight || 0,
        img2?.offsetHeight || 0,
        img3?.offsetHeight || 0,
        cardW * 1.2,
      );

      // 1. Initial row: horizontally centered, equal gaps, centered vertically in viewport
      const initialGap = Math.max(10, Math.min(34, W * 0.022));
      const initialY = Math.max(84, Math.round((H - cardH) / 2));
      const stepX = cardW + initialGap;

      positions.initial = {
        left: { x: -stepX, y: initialY, scale: 1 },
        center: { x: 0, y: initialY, scale: 1 },
        right: { x: stepX, y: initialY, scale: 1 },
      };

      // 2. Final layout: computed from untransformed layout offsets of heading and CTA
      const headingBox = getOffsetInSection(headingEl, sectionEl);
      const buttonBox = getOffsetInSection(buttonEl, sectionEl);

      let maxHeadingW = 0;
      textLinesRef.current.forEach((line) => {
        const h2 = line?.querySelector("h2");
        if (h2) {
          maxHeadingW = Math.max(maxHeadingW, h2.offsetWidth);
        }
      });

      const buttonBottom = buttonBox.top + buttonBox.height;
      const bottomEdgePad = Math.max(24, H * 0.03);
      const gapBelowBtn = Math.max(24, Math.min(36, H * 0.032));

      const baseScale = W < 640 ? 0.78 : 0.8;

      // Horizontal corridor available on each side of the heading
      const sideEdgePad = Math.max(16, W * 0.04);
      const corridorW = W / 2 - maxHeadingW / 2 - sideEdgePad;
      const minSideCorridor = cardW * 0.58 + 16;

      let finalScale = baseScale;
      if (W < 640 || corridorW < minSideCorridor) {
        finalScale = Math.max(0.5, Math.min(baseScale, (W * 0.36) / cardW));
      } else {
        const gapFromHeading = Math.max(20, W * 0.025);
        const maxSideW = corridorW - gapFromHeading;
        finalScale = Math.max(0.55, Math.min(baseScale, maxSideW / cardW));
      }

      const scaledW = cardW * finalScale;
      const scaledH = cardH * finalScale;
      // Since transformOrigin is "center top", top edge is at `y` regardless of scale
      const centerFinalY = Math.round(buttonBottom + gapBelowBtn);

      // Expand section height if needed so the full-sized center card is never cropped
      const requiredHeight = Math.ceil(centerFinalY + scaledH + bottomEdgePad);
      if (requiredHeight > H) {
        sectionEl.style.minHeight = `${requiredHeight}px`;
      }

      if (W < 640 || corridorW < minSideCorridor) {
        // Mobile / narrow screens: place left & right cards symmetrically above the heading
        const topSafe = 80;
        const subtitleBox = subtitleRef.current
          ? getOffsetInSection(subtitleRef.current, sectionEl)
          : headingBox;
        const availableTop = Math.max(54, subtitleBox.top - topSafe - 12);

        const sideOffsetX = Math.min(
          W * 0.25,
          W / 2 - sideEdgePad - scaledW / 2,
        );
        const sideFinalY = Math.round(
          topSafe + Math.max(0, (availableTop - scaledH) / 2),
        );

        positions.final = {
          left: { x: -sideOffsetX, y: sideFinalY, scale: finalScale },
          center: { x: 0, y: centerFinalY, scale: finalScale },
          right: { x: sideOffsetX, y: sideFinalY, scale: finalScale },
        };
      } else {
        // Tablet / desktop: place left & right cards symmetrically beside the heading
        const gapFromHeading = Math.max(20, W * 0.025);

        // Center each side card in the corridor between viewport edge and heading
        const corridorCenterFromEdge =
          sideEdgePad + (corridorW - gapFromHeading) / 2;
        const clampedCenterFromEdge = Math.max(
          sideEdgePad + scaledW / 2,
          corridorCenterFromEdge,
        );
        const sideOffsetX = W / 2 - clampedCenterFromEdge;

        const headingCenterY = headingBox.top + headingBox.height / 2;
        const sideFinalY = Math.max(
          112,
          Math.round(headingCenterY - scaledH / 2),
        );

        positions.final = {
          left: { x: -sideOffsetX, y: sideFinalY, scale: finalScale },
          center: { x: 0, y: centerFinalY, scale: finalScale },
          right: { x: sideOffsetX, y: sideFinalY, scale: finalScale },
        };
      }
    };

    const ctx = gsap.context(() => {
      computePositions();
      ScrollTrigger.addEventListener("refreshInit", computePositions);

      // Anchor every card horizontally at center and vertically at its top edge
      gsap.set([image1Ref.current, image2Ref.current, image3Ref.current], {
        xPercent: -50,
        yPercent: 0,
        transformOrigin: "50% 0%",
      });

      // Set initial text state
      gsap.set(allTextElements, {
        scale: 1.5,
        opacity: 0,
        y: 40,
      });

      // Create the scroll-linked timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top top",
          end: "+=105%",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Animate from centered horizontal row to balanced final positions
      tl.fromTo(
        image1Ref.current,
        {
          x: () => positions.initial.left.x,
          y: () => positions.initial.left.y,
          scale: () => positions.initial.left.scale,
        },
        {
          x: () => positions.final.left.x,
          y: () => positions.final.left.y,
          scale: () => positions.final.left.scale,
          duration: 1,
          ease: "power2.out",
        },
        0,
      )
        .fromTo(
          image2Ref.current,
          {
            x: () => positions.initial.right.x,
            y: () => positions.initial.right.y,
            scale: () => positions.initial.right.scale,
          },
          {
            x: () => positions.final.right.x,
            y: () => positions.final.right.y,
            scale: () => positions.final.right.scale,
            duration: 1,
            ease: "power2.out",
          },
          0,
        )
        .fromTo(
          image3Ref.current,
          {
            x: () => positions.initial.center.x,
            y: () => positions.initial.center.y,
            scale: () => positions.initial.center.scale,
          },
          {
            x: () => positions.final.center.x,
            y: () => positions.final.center.y,
            scale: () => positions.final.center.scale,
            duration: 1,
            ease: "power2.out",
          },
          0,
        )
        // Text reveals
        .to(
          allTextElements,
          {
            scale: 1,
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.9,
            ease: "power3.out",
          },
          0.42,
        );
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      ScrollTrigger.removeEventListener("refreshInit", computePositions);
      ctx.revert();
    };
  }, []);

  const handleImageLoad = useCallback(() => {
    ScrollTrigger.refresh();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative grid min-h-screen w-full overflow-hidden bg-surface"
    >
      {/* Content Layer */}
      <div
        ref={containerRef}
        className="relative z-20 col-start-1 row-start-1 container mx-auto px-4 pt-44 text-center sm:pt-[clamp(7rem,13vh,8rem)]"
      >
        {/* Subtitle */}
        <div ref={subtitleRef} className="mb-2.5 sm:mb-3">
          <div className="badge border-accent/20">
            Let's Design Your Vision
          </div>
        </div>

        {/* Shadow Text Headings */}
        <div ref={headingGroupRef} className="space-y-1 sm:space-y-1.5">
          {[
            "Ready to bring",
            "your brand to life?",
            "Let's create",
            "something bold",
          ].map((text, index) => (
            <div
              key={index}
              ref={(el) => (textLinesRef.current[index] = el)}
              className="relative"
            >
              <h2 className="section-heading text-low opacity-30 absolute left-1/2 -translate-x-1/2 whitespace-nowrap">
                {text}
              </h2>
              <h2 className="section-heading text-high relative left-1/2 -translate-x-1/2 w-fit whitespace-nowrap">
                {text}
              </h2>
            </div>
          ))}
        </div>

        <div className="h-5 sm:h-6 lg:h-7"></div>

        {/* Button */}
        <a ref={buttonRef} href="/contact" className="inline-block group">
          <div className="flex items-center space-x-4 bg-accent text-white px-8 py-4 rounded-full hover:bg-black transition-colors duration-300 shadow-xl">
            <span className="btn-text relative overflow-hidden h-6">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">
                Get in Touch
              </span>
              <span className="block absolute top-full left-0 transition-transform duration-300 group-hover:top-0">
                Get in Touch
              </span>
            </span>
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center overflow-hidden">
              <div className="relative w-5 h-5">
                <svg
                  className="absolute top-0 left-0 transition-transform duration-300 group-hover:-translate-x-7"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="black"
                >
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
                </svg>
                <svg
                  className="absolute top-0 left-full transition-transform duration-300 group-hover:left-0"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="black"
                >
                  <path d="M16.1716 10.9999L10.8076 5.63589L12.2218 4.22168L20 11.9999L12.2218 19.778L10.8076 18.3638L16.1716 12.9999H4V10.9999H16.1716Z"></path>
                </svg>
              </div>
            </div>
          </div>
        </a>
      </div>

      {/* Images Layer */}
      <div className="pointer-events-none relative z-10 col-start-1 row-start-1 h-full w-full">
        <img
          ref={image1Ref}
          onLoad={handleImageLoad}
          src="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c9c563084ecccba9_img-06.jpg"
          loading="eager"
          srcSet="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c9c563084ecccba9_img-06-p-500.jpg 500w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c9c563084ecccba9_img-06-p-800.jpg 800w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c9c563084ecccba9_img-06.jpg 860w"
          alt="Mockup"
          className="absolute left-1/2 top-0 w-[clamp(6.5rem,18vw,18rem)] rounded-3xl shadow-2xl"
        />
        <img
          ref={image2Ref}
          onLoad={handleImageLoad}
          src="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20882f18113efc6658_img-02.jpg"
          loading="eager"
          srcSet="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20882f18113efc6658_img-02-p-500.jpg 500w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20882f18113efc6658_img-02-p-800.jpg 800w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20882f18113efc6658_img-02.jpg 860w"
          alt="Mockup"
          className="absolute left-1/2 top-0 w-[clamp(6.5rem,18vw,18rem)] rounded-3xl shadow-2xl"
        />
        <img
          ref={image3Ref}
          onLoad={handleImageLoad}
          src="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c48e40bd24eb715c_img-08.jpg"
          loading="eager"
          srcSet="https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c48e40bd24eb715c_img-08-p-500.jpg 500w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c48e40bd24eb715c_img-08-p-800.jpg 800w, https://cdn.prod.website-files.com/682b7a5d0262d836f09f8093/682b9d20c48e40bd24eb715c_img-08.jpg 860w"
          alt="Mockup"
          className="absolute left-1/2 top-0 w-[clamp(6.5rem,18vw,18rem)] rounded-3xl shadow-2xl"
        />
      </div>
    </section>
  );
};

export default VisionSection;