import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion as Motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, MapPin, Clock, Briefcase, X, ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";

const CULTURE_PILLARS = [
  {
    index: "01",
    title: "Craft & Ownership",
    detail: "Ship resilient software and refined interfaces with pride in every detail.",
  },
  {
    index: "02",
    title: "Curious Engineering",
    detail: "Explore modern stacks, AI workflows, and scalable system architecture.",
  },
  {
    index: "03",
    title: "Open Collaboration",
    detail: "Designers and engineers work side by side from discovery to launch.",
  },
  {
    index: "04",
    title: "Continuous Growth",
    detail: "Learn fast on real client products with mentorship and shared momentum.",
  },
];

const CATEGORIES = ["all", "engineering", "design", "product"];

const JOBS = [
  {
    id: 1,
    index: "01",
    title: "Full-Stack Web Engineer",
    department: "Engineering",
    location: "New Delhi / Remote",
    type: "Full-time",
    level: "Mid – Senior",
    description:
      "Architect and build responsive web platforms, SaaS dashboards, and reliable API integrations using React, Node.js, and modern TypeScript tooling.",
    requirements: [
      "3+ years building production web applications with React and modern JavaScript/TypeScript",
      "Strong command of Tailwind CSS, component architecture, and frontend performance",
      "Hands-on experience designing REST or GraphQL APIs and relational/NoSQL databases",
      "Clear engineering communication and ownership from architecture to deployment",
    ],
    benefits: [
      "Flexible hybrid or remote collaboration with our New Delhi product studio",
      "Direct ownership across end-to-end client and in-house SaaS builds",
      "Dedicated learning budget for courses, tooling, and technical growth",
      "Transparent career progression alongside founders and senior engineers",
    ],
  },
  {
    id: 2,
    index: "02",
    title: "UI/UX & Product Designer",
    department: "Design",
    location: "New Delhi / Hybrid",
    type: "Full-time",
    level: "Mid-level",
    description:
      "Design clear, human-centered interfaces, Figma design systems, and interactive digital experiences across web and mobile products.",
    requirements: [
      "2+ years designing digital products, SaaS workflows, and responsive web experiences",
      "Fluency in Figma components, prototyping, typography, and scalable design tokens",
      "Portfolio showcasing user flows, visual craft, and problem-solving clarity",
      "Ability to collaborate closely with frontend engineers during implementation",
    ],
    benefits: [
      "Shape the visual direction of multi-industry digital products from day one",
      "Close design-to-engineering feedback loop with zero agency handoff silos",
      "Learning support for design systems, motion, and creative experimentation",
      "Flexible working schedule focused on output and deep focus",
    ],
  },
  {
    id: 3,
    index: "03",
    title: "AI & ML Solutions Engineer",
    department: "Engineering",
    location: "Remote / New Delhi",
    type: "Full-time",
    level: "Mid – Senior",
    description:
      "Build practical AI-powered features, custom LLM workflows, intelligent automation pipelines, and data-driven backend services.",
    requirements: [
      "Solid experience in Python, Node.js, and integrating LLM or ML APIs into production apps",
      "Familiarity with retrieval pipelines, prompt evaluation, structured outputs, and automation",
      "Understanding of backend latency, cost optimization, and data privacy practices",
      "Curiosity for turning emerging AI capabilities into reliable user-facing features",
    ],
    benefits: [
      "Work on real-world generative AI, analytics, and workflow automation products",
      "Access to cloud compute, model APIs, and experimentation sandboxes",
      "Hybrid or remote flexibility with collaborative engineering reviews",
      "Meaningful impact shaping RougeCodes' AI engineering practice",
    ],
  },
  {
    id: 4,
    index: "04",
    title: "Flutter Mobile App Developer",
    department: "Engineering",
    location: "New Delhi / Remote",
    type: "Full-time",
    level: "Mid-level",
    description:
      "Develop smooth cross-platform iOS and Android applications with dependable offline sync, clean animations, and maintainable architecture.",
    requirements: [
      "2+ years shipping cross-platform mobile apps with Flutter and Dart",
      "Experience with state management, REST/WebSocket APIs, and native device integrations",
      "Sharp eye for responsive touch interactions, performance profiling, and UI polish",
      "Familiarity with Play Store and App Store release workflows",
    ],
    benefits: [
      "Build consumer and business mobile applications from MVP to scale",
      "Modern engineering practices with clean code reviews and CI/CD pipelines",
      "Flexible remote or studio-based work setup",
      "Annual learning allowance and hardware support",
    ],
  },
  {
    id: 5,
    index: "05",
    title: "Technical Product Strategist",
    department: "Product",
    location: "New Delhi / Hybrid",
    type: "Full-time",
    level: "Mid – Senior",
    description:
      "Partner with founders and engineering leads to scope MVPs, define product roadmaps, and guide delivery milestones from discovery to launch.",
    requirements: [
      "3+ years leading digital product discovery, scoping, and agile delivery",
      "Strong technical literacy across web, mobile, cloud, and API systems",
      "Clear documentation, milestone planning, and stakeholder communication skills",
      "Track record of aligning business goals with user experience and engineering scope",
    ],
    benefits: [
      "Lead discovery and product architecture for fast-moving startups and enterprises",
      "Autonomy to shape delivery frameworks across cross-functional squads",
      "Direct collaboration with design and engineering leadership",
      "Growth path into product leadership as the studio expands",
    ],
  },
];

const REVEAL_EASE = [0.22, 1, 0.36, 1];

const SlidingArrowIcon = ({ darkCircle = false }) => {
  const iconColor = darkCircle ? "text-white" : "text-current";
  const wrapperClass = darkCircle
    ? "relative inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#15191c] text-white overflow-hidden transition-colors duration-300 group-hover:bg-[#357f20]"
    : "relative inline-flex h-4 w-4 shrink-0 overflow-hidden";

  return (
    <span className={wrapperClass} aria-hidden="true">
      <span className="relative h-4 w-4 overflow-hidden">
        <svg
          className={`absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover:translate-x-full ${iconColor}`}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
        <svg
          className={`absolute inset-0 h-4 w-4 -translate-x-full transition-transform duration-300 group-hover:translate-x-0 ${iconColor}`}
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
      </span>
    </span>
  );
};

const RoleModal = ({ job, onClose }) => {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <Motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="career-modal-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <Motion.div
        className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl border border-black/10 bg-white shadow-2xl"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 14, scale: 0.98 }}
        transition={{ duration: 0.25, ease: REVEAL_EASE }}
      >
        {/* Dark Studio Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#0b0d0c] p-6 text-white sm:p-8">
          <div className="min-w-0">
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-[#8ba888]/40 bg-[#8ba888]/15 px-2.5 py-0.5 font-mono text-xs text-[#8ba888]">
                {job.index} / {job.department}
              </span>
              <span className="font-mono text-xs text-white/60">{job.level}</span>
            </div>

            <h3
              id="career-modal-title"
              className="font-['Phudu',sans-serif] text-2xl font-medium tracking-tight text-white sm:text-3xl"
            >
              {job.title}
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/75 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#8ba888]" />
                {job.location}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#8ba888]" />
                {job.type}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#8ba888]" />
                {job.department}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close role details"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-white/30 hover:bg-white hover:text-[#0b0d0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8ba888]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h4 className="mb-2 text-xs font-mono uppercase tracking-wider text-[#44624a]">
              About the Role
            </h4>
            <p className="text-sm leading-relaxed text-[#5b636b] sm:text-[0.975rem]">
              {job.description}
            </p>
          </div>

          <div className="border-t border-black/10 pt-5">
            <h4 className="mb-3 text-xs font-mono uppercase tracking-wider text-[#44624a]">
              What You'll Bring
            </h4>
            <ul className="space-y-2.5">
              {job.requirements.map((req, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#15191c]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#357f20]/10 text-[#357f20]">
                    <Check className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-black/10 pt-5">
            <h4 className="mb-3 text-xs font-mono uppercase tracking-wider text-[#44624a]">
              What We Offer
            </h4>
            <ul className="space-y-2.5">
              {job.benefits.map((benefit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#5b636b]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8ba888]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3 border-t border-black/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs text-[#5b636b]">
              Include your portfolio, GitHub, or resume when reaching out.
            </span>
            <Link
              to="/contact"
              onClick={onClose}
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#15191c] px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[#357f20] sm:w-auto"
            >
              <span>Apply for this Role</span>
              <SlidingArrowIcon />
            </Link>
          </div>
        </div>
      </Motion.div>
    </Motion.div>
  );
};

const Career = () => {
  const [selectedJob, setSelectedJob] = useState(null);
  const [filter, setFilter] = useState("all");
  const openingsRef = useRef(null);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const filteredJobs = useMemo(
    () =>
      filter === "all"
        ? JOBS
        : JOBS.filter((job) => job.department.toLowerCase() === filter),
    [filter],
  );

  const handleExploreOpportunities = (e) => {
    if (pathname === "/services" && openingsRef.current) {
      e.preventDefault();
      openingsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const fadeProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.5, delay, ease: REVEAL_EASE },
        };

  return (
    <section
      className="w-full overflow-x-clip border-t border-black/10 bg-page py-16 md:py-24"
      aria-labelledby="careers-title"
    >
      <Container size="xl">
        {/* Top Editorial Split */}
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Careers Intro & Primary CTA */}
          <Motion.div className="lg:col-span-7" {...fadeProps(0)}>
            <div className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-widest text-[#5b636b]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#357f20] ring-4 ring-[#357f20]/15"
                aria-hidden="true"
              />
              <span>CAREERS</span>
            </div>

            <h2
              id="careers-title"
              className="section-heading text-high max-w-2xl"
            >
              Build the Future{" "}
              <span className="text-darkAccent">With Us.</span>
            </h2>

            <p className="subheading text-mid mt-5 max-w-2xl leading-relaxed">
              Join a team of curious minds, creative thinkers, and passionate
              engineers building meaningful digital products. At RougeCodes, we
              believe in learning, collaboration, innovation, and growing
              together.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                to="/services#careers"
                onClick={handleExploreOpportunities}
                className="group inline-flex items-center gap-3 rounded-full bg-[#15191c] px-6 py-3.5 text-sm font-medium text-white shadow-xs transition-all duration-300 hover:bg-[#357f20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#357f20]"
              >
                <span>Explore Opportunities</span>
                <SlidingArrowIcon />
              </Link>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-white px-5 py-3.5 text-sm font-medium text-[#15191c] transition-all duration-300 hover:border-black/30 hover:bg-[#15191c] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15191c]"
              >
                <span>Send Open Application</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Motion.div>

          {/* Right Column — Engineering Culture Card */}
          <Motion.div className="lg:col-span-5" {...fadeProps(0.1)}>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d0c] p-6 text-white shadow-xl sm:p-8">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.06]"
                style={{
                  backgroundImage:
                    "radial-gradient(#ffffff 1px, transparent 1px)",
                  backgroundSize: "16px 16px",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#8ba888]">
                    Life at RougeCodes
                  </span>
                  <span className="font-mono text-xs text-white/50">
                    New Delhi · Remote
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {CULTURE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.index}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors duration-300 hover:border-[#8ba888]/40"
                    >
                      <span className="font-mono text-[11px] font-medium text-[#8ba888]">
                        {pillar.index}
                      </span>
                      <h3 className="mt-1.5 text-sm font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/65">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Motion.div>
        </div>

        {/* Open Roles Explorer */}
        <div
          id="open-opportunities"
          ref={openingsRef}
          className="mt-14 scroll-mt-28 border-t border-black/10 pt-12 md:mt-20 md:pt-16"
        >
          <Motion.div
            className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
            {...fadeProps(0.05)}
          >
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-['Phudu',sans-serif] text-2xl font-medium tracking-tight text-[#15191c] sm:text-3xl">
                  Open Roles
                </h3>
                <span className="rounded-full border border-[#44624a]/20 bg-[#8ba888]/15 px-3 py-0.5 font-mono text-xs font-medium text-[#44624a]">
                  {String(filteredJobs.length).padStart(2, "0")}{" "}
                  {filteredJobs.length === 1 ? "position" : "positions"}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#5b636b]">
                Select any role to inspect expectations, stack details, and how to apply.
              </p>
            </div>

            {/* Department Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter open roles by department"
            >
              {CATEGORIES.map((category) => {
                const isActive = filter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium capitalize transition-all duration-200 sm:px-5 sm:text-sm ${
                      isActive
                        ? "bg-[#15191c] text-white shadow-xs"
                        : "border border-black/10 bg-white text-[#5b636b] hover:border-black/25 hover:text-[#15191c]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Motion.div>

          {/* Role Rows */}
          <div className="space-y-3.5">
            <AnimatePresence mode="popLayout">
              {filteredJobs.map((job) => (
                <Motion.div
                  key={job.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: REVEAL_EASE }}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedJob(job)}
                    className="group w-full cursor-pointer rounded-2xl border border-black/10 bg-white p-5 text-left transition-all duration-300 hover:border-[#44624a]/45 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#357f20] sm:p-7 md:hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
                      <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                        <span
                          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8ba888]/40 bg-[#8ba888]/12 font-mono text-xs font-semibold text-[#44624a] transition-colors duration-300 group-hover:border-[#357f20] group-hover:bg-[#357f20] group-hover:text-white"
                          aria-hidden="true"
                        >
                          {job.index}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                            <h4 className="text-lg font-semibold tracking-[-0.015em] text-[#15191c] transition-colors duration-200 group-hover:text-[#357f20] sm:text-xl">
                              {job.title}
                            </h4>
                            <span className="rounded-full border border-[#357f20]/20 bg-[#357f20]/8 px-2.5 py-0.5 text-xs font-medium text-[#357f20]">
                              {job.department}
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[#5b636b]">
                            <span>{job.location}</span>
                            <span aria-hidden="true">·</span>
                            <span>{job.type}</span>
                            <span aria-hidden="true">·</span>
                            <span>{job.level}</span>
                          </div>

                          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#5b636b] line-clamp-2">
                            {job.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center justify-between border-t border-black/8 pt-3 md:justify-end md:gap-3 md:border-t-0 md:pt-0">
                        <span className="text-xs font-medium text-[#15191c] transition-colors duration-200 group-hover:text-[#357f20] sm:text-sm">
                          View Role
                        </span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#15191c] transition-all duration-300 group-hover:border-[#15191c] group-hover:bg-[#15191c] group-hover:text-white">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                </Motion.div>
              ))}
            </AnimatePresence>

            {filteredJobs.length === 0 && (
              <div className="rounded-2xl border border-black/10 bg-white px-6 py-12 text-center">
                <p className="text-sm text-[#5b636b]">
                  No openings are currently listed in this department.
                </p>
              </div>
            )}
          </div>

          {/* General Talent Callout Strip */}
          <Motion.div
            className="mt-10 flex flex-col justify-between gap-5 rounded-2xl border border-black/10 bg-white p-6 sm:p-8 md:flex-row md:items-center"
            {...fadeProps(0.1)}
          >
            <div className="max-w-xl">
              <h4 className="text-base font-semibold text-[#15191c] sm:text-lg">
                Don't see the exact role you're looking for?
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-[#5b636b]">
                We're always interested in meeting thoughtful engineers, designers,
                and builders. Send over your work and say hello.
              </p>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-full shrink-0 items-center justify-between gap-4 rounded-full border border-black/15 bg-page px-5 py-3 text-sm font-medium text-[#15191c] transition-all duration-300 hover:border-[#15191c] hover:bg-[#15191c] hover:text-white sm:w-auto sm:justify-center"
            >
              <span>Send Your Resume</span>
              <SlidingArrowIcon darkCircle />
            </Link>
          </Motion.div>
        </div>
      </Container>

      {/* Role Details Modal */}
      <AnimatePresence>
        {selectedJob && (
          <RoleModal job={selectedJob} onClose={() => setSelectedJob(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Career;
