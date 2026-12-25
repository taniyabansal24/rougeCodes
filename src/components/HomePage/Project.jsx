import React, { useState, useEffect, useRef } from "react";
import Container from "../ui/Container";
import trustyMoney from "../../assets/trustyMoney.png";
import cafeFlow from "../../assets/cafeFlow.png";
import {
  GraduationCap,
  BookOpen,
  Wallet,
  Coffee,
  Lock,
} from "lucide-react";

const iconMap = {
  "graduation-cap": GraduationCap,
  "book-open": BookOpen,
  wallet: Wallet,
  coffee: Coffee,
};

const Project = () => {
  const [activeProject, setActiveProject] = useState(0);
  const rowsRef = useRef([]);

  const projects = [
    {
      id: 1,
      title: "RougeClasses",
      category: "SaaS Product, EdTech",
      icon: "graduation-cap",
      image: trustyMoney,
    },
    {
      id: 2,
      title: "Radhey Coaching",
      category: "Frontend Development, SaaS Integration",
      icon: "book-open",
      image: cafeFlow,
    },
    {
      id: 3,
      title: "Trusty Money",
      category: "Frontend Development, FinTech",
      icon: "wallet",
      image: trustyMoney,
    },
    {
      id: 4,
      title: "Cafe-Flow",
      category: "In-house Project, Hospitality",
      icon: "coffee",
      image: cafeFlow,
    },
  ];

  // Replace IntersectionObserver with center-based scroll detection
  useEffect(() => {
    let ticking = false;
    let rafId;

    const updateActiveProject = () => {
      const viewportCenter = window.innerHeight / 2;

      let closestIndex = 0;
      let closestDistance = Infinity;

      rowsRef.current.forEach((row, index) => {
        if (!row) return;

        const rect = row.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;

        const distance = Math.abs(viewportCenter - rowCenter);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveProject(closestIndex);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        rafId = requestAnimationFrame(updateActiveProject);
        ticking = true;
      }
    };

    // Initial calculation
    updateActiveProject();

    // Add scroll listener
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const renderIcon = (type, isActive) => {
    const Icon = iconMap[type] || GraduationCap;
    return (
      <Icon
        className={`w-full h-full ${isActive ? "text-white" : "text-current"}`}
        strokeWidth={1.6}
      />
    );
  };

  return (
    <section className="section w-full bg-white" aria-labelledby="projects-title">
      {/* Header Section - Following system pattern */}
      <div className="border-b border-gray-200 pb-14 md:pb-18">
        <Container size="sm" className="text-center">
          <span className="badge mb-3 inline-block">Our Work</span>
          <h2 id="projects-title" className="section-heading text-high mb-6">Selected Projects</h2>
          <p className="subheading text-mid">
            Explore some of the products and brands we’ve helped build.
          </p>
        </Container>
      </div>

      {/* Projects List */}
      <div className="w-full transition-all duration-500 opacity-100 translate-y-0">
        <div role="list" className="divide-y divide-gray-200">
          {projects.map((project, index) => {
            const isActive = activeProject === index;

            return (
              <div
                key={project.id}
                role="listitem"
                data-index={index}
                ref={(el) => (rowsRef.current[index] = el)}
                className={`relative w-full transition-all duration-700 ease-out cursor-pointer ${isActive
                  ? "bg-[#8ba888] text-white"
                  : "bg-white text-black hover:bg-gray-50"
                  }`}
              >
                <Container className="py-8 md:py-10">
                  <div className="flex items-center justify-between">
                    {/* Title and Category Section */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="relative w-6 h-6 shrink-0">
                          {renderIcon(project.icon, isActive)}
                        </div>
                        <h3 className="card-title">{project.title}</h3>
                        <span className="subheading hidden md:inline text-low">
                          —
                        </span>
                        <span
                          className={`subheading hidden md:inline transition-colors duration-300 ${isActive ? "text-low" : "text-mid"
                            }`}
                        >
                          {project.category}
                        </span>
                        {/* Mobile category */}
                        <span
                          className={`subheading md:hidden w-full transition-colors duration-300 ${isActive ? "text-low" : "text-mid"
                            } mt-1`}
                        >
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Contact Button */}
                    <div className="shrink-0 ml-6">
                      <a
                        href={`mailto:matthisgarnier.contact@gmail.com?subject=I%20loved%20${encodeURIComponent(project.title)}%20project%2C%20Matthis%20!`}
                        className={`inline-flex items-center gap-2 px-4 py-2 subheading border rounded-full transition-all duration-500 hover:scale-105 ${isActive
                          ? "border-white text-white hover:bg-white hover:text-black"
                          : "border-current text-current hover:bg-gray-100"
                          }`}
                      >
                        <div className="w-4 h-4">
                          <Lock
                            className={`w-full h-full ${isActive ? "text-white" : "text-current"}`}
                            strokeWidth={1.6}
                          />
                        </div>
                        <span className="subheading">Contact</span>
                      </a>
                    </div>
                  </div>
                </Container>

                {/* Floating Image */}
                <div
                  className={`absolute right-[12%] md:right-[18%] lg:right-[22%] 
  top-1/2 -translate-y-1/2 
  w-50  h-68 
  overflow-hidden z-20 pointer-events-none 
  transition-all duration-700 ease-out will-change-transform 
  ${isActive
                      ? "opacity-100 scale-100 translate-x-0"
                      : "opacity-0 scale-90 translate-x-12"
                    }`}
                >
                  <div className="relative w-full h-full overflow-hidden rounded-xl ">
                    <picture>
                      <source srcSet={project.imageSrcset} type="image/png" />
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        loading="lazy"
                      />
                    </picture>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Project;
