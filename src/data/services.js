import serviceWebImg from "../assets/service-web.jpg";
import serviceMobileImg from "../assets/service-mobile.jpg";
import serviceAiImg from "../assets/service-ai.jpg";
import serviceDesignImg from "../assets/service-design.jpg";
import serviceCloudImg from "../assets/service-cloud.jpg";
import serviceBrandingImg from "../assets/service-branding.jpg";
import serviceMvpImg from "../assets/service-mvp.jpg";

export const SERVICES_DATA = [
  {
    id: "software-web",
    index: "01",
    title: "Software & Web Development",
    subtitle: "Web Platforms, SaaS & Custom Software",
    homeDescription:
      "Fast, reliable websites, SaaS platforms, and custom web software engineered for clean performance and long-term maintainability.",
    features: [
      "Custom Websites",
      "SaaS Platforms",
      "E-commerce",
      "Full-Stack & APIs",
      "Web Applications",
    ],
    pageDescription:
      "We engineer high-performing websites, multi-tenant SaaS platforms, and custom business software tailored to how your team and customers operate.",
    closingNote:
      "Built with clean architecture, responsive performance, and dependable API integrations.",
    image: serviceWebImg,
    dark: false,
    accordionItems: [
      {
        question: "Custom & Business Websites",
        answer:
          "Custom Website Development, Business & Corporate Websites, and Website Redesign & Optimization built for clarity, fast load times, and measurable conversion.",
      },
      {
        question: "Web Applications & SaaS Platforms",
        answer:
          "Web Application Development and SaaS Platform Development with role-based access, real-time dashboards, subscription workflows, and modular frontends.",
      },
      {
        question: "E-commerce & Custom Software",
        answer:
          "E-commerce Website Development and Custom Software Development tailored around your storefront catalog, checkout flows, inventory, and internal operations.",
      },
      {
        question: "Full-Stack & API Engineering",
        answer:
          "Full-Stack Development and API Development & Integration connecting payment gateways, CRMs, analytics tools, and third-party platforms seamlessly.",
      },
    ],
  },
  {
    id: "mobile",
    index: "02",
    title: "Mobile App Development",
    subtitle: "iOS, Android & Cross-Platform Apps",
    homeDescription:
      "Native and cross-platform mobile applications designed for fluid touch interactions, dependable offline support, and clean backend sync.",
    features: [
      "Android & iOS",
      "Flutter",
      "Cross-Platform",
      "On-Demand Apps",
      "Maintenance & Support",
    ],
    pageDescription:
      "From consumer apps to specialized business workflows, we build mobile experiences that feel responsive across devices and stay dependable after launch.",
    closingNote:
      "Engineered for smooth 60fps interactions, clean store releases, and long-term stability.",
    image: serviceMobileImg,
    dark: false,
    accordionItems: [
      {
        question: "Android & iOS App Development",
        answer:
          "Android App Development and iOS App Development crafted around platform-native navigation, accessibility, and responsive device performance.",
      },
      {
        question: "Cross-Platform & Flutter Development",
        answer:
          "Cross-Platform App Development and Flutter App Development using unified, maintainable codebases to launch consistently across Android and iOS.",
      },
      {
        question: "Business & On-Demand Applications",
        answer:
          "Custom Business Applications and On-Demand Application Development featuring real-time updates, booking flows, notifications, and role-specific views.",
      },
      {
        question: "App Maintenance & Support",
        answer:
          "Ongoing App Maintenance & Support covering OS version upgrades, crash diagnostics, performance tuning, and continuous feature releases.",
      },
    ],
  },
  {
    id: "ai-ml",
    index: "03",
    title: "AI & Machine Learning Solutions",
    subtitle: "Intelligent Automation & Data Systems",
    homeDescription:
      "Practical AI-powered software, custom LLM workflows, and predictive analytics built to automate operations and turn data into clear decisions.",
    features: [
      "AI Applications",
      "Generative AI & LLMs",
      "AI Chatbots",
      "Workflow Automation",
      "Predictive Analytics",
    ],
    pageDescription:
      "We embed generative AI, custom language models, and machine learning pipelines directly into your products and operations for reliable, measurable outcomes.",
    closingNote:
      "Grounded in clean data pipelines, strict guardrails, and practical workflow integration.",
    image: serviceAiImg,
    dark: false,
    accordionItems: [
      {
        question: "AI-Powered Apps & Generative AI",
        answer:
          "AI-Powered Application Development and Generative AI Integration embedding intelligent search, summarization, and assistive capabilities into your software.",
      },
      {
        question: "Custom LLMs & AI Chatbots",
        answer:
          "Custom LLM Integration and AI Chatbot Development grounded in your documentation and internal systems with retrieval pipelines and structured outputs.",
      },
      {
        question: "Machine Learning & Workflow Automation",
        answer:
          "Machine Learning Solutions and AI Automation & Workflow Integration that streamline triage, document processing, and repetitive operational tasks.",
      },
      {
        question: "Data & Predictive Analytics",
        answer:
          "Data Analytics & Business Intelligence and Predictive Analytics Systems transforming operational data into clear forecasts and executive dashboards.",
      },
    ],
  },
  {
    id: "ui-ux",
    index: "04",
    title: "UI/UX & Product Design",
    subtitle: "Interfaces, Systems & Interactive Web",
    homeDescription:
      "Human-centered product design, structured Figma design systems, and interactive web experiences that make complex products effortless to use.",
    features: [
      "UI/UX Design",
      "Figma & Prototypes",
      "Design Systems",
      "3D Web Experiences",
      "Website Redesign",
    ],
    pageDescription:
      "We translate product requirements into intuitive user flows, scalable Figma component systems, and polished interfaces built for real engineering handoff.",
    closingNote:
      "Focused on usability, visual consistency, and friction-free digital experiences.",
    image: serviceDesignImg,
    dark: false,
    accordionItems: [
      {
        question: "UI/UX & Interface Design",
        answer:
          "UI/UX Design and Website & App Interface Design shaped around clear information architecture, hierarchy, and intuitive user journeys.",
      },
      {
        question: "Wireframing & Figma Product Design",
        answer:
          "Wireframing & Prototyping and Figma-Based Product Design with interactive prototypes to test flows and align teams before development begins.",
      },
      {
        question: "Scalable Design Systems",
        answer:
          "Comprehensive Design Systems featuring reusable components, typography scales, color tokens, and accessible interaction patterns.",
      },
      {
        question: "Interactive 3D, Redesign & Optimization",
        answer:
          "Interactive & 3D Web Experiences, Website Redesign, and Product Experience Optimization refining existing interfaces for higher clarity and engagement.",
      },
    ],
  },
  {
    id: "cloud-backend",
    index: "05",
    title: "Cloud, Backend & Infrastructure",
    subtitle: "Resilient Architecture, DevOps & Scale",
    homeDescription:
      "Secure backend systems, database architectures, and automated AWS cloud infrastructure engineered for uptime, speed, and growth.",
    features: [
      "Backend & Databases",
      "AWS & Cloud",
      "DevOps & CI/CD",
      "Server Management",
      "Performance & Scale",
    ],
    pageDescription:
      "We design and manage the server-side foundation behind your applications—keeping data structured, deployments automated, and performance consistent under load.",
    closingNote:
      "Architected for high availability, automated delivery, and predictable scaling.",
    image: serviceCloudImg,
    dark: false,
    accordionItems: [
      {
        question: "Backend & Database Architecture",
        answer:
          "Backend Development and Database Architecture & Management engineered for data integrity, secure authentication, and fast query execution.",
      },
      {
        question: "Cloud Apps, AWS & Deployment",
        answer:
          "Cloud Application Development, Cloud Deployment & Configuration, and AWS & Cloud Integration structured for reliability and resource efficiency.",
      },
      {
        question: "Server Management & DevOps CI/CD",
        answer:
          "Server Management and DevOps & CI/CD automation enabling repeatable builds, automated checks, zero-downtime releases, and monitoring.",
      },
      {
        question: "Scalable Architecture & Optimization",
        answer:
          "Scalable System Architecture and Performance Optimization covering caching strategies, load distribution, and API latency reduction.",
      },
    ],
  },
  {
    id: "branding-digital",
    index: "06",
    title: "Branding & Digital Presence",
    subtitle: "Identity, Content & Organic Growth",
    homeDescription:
      "Distinctive brand identities, creative visual assets, and SEO-focused digital execution that help modern products communicate clearly.",
    features: [
      "Brand Identity & Logo",
      "Social Creatives",
      "Video & Content",
      "Digital Marketing",
      "Website SEO",
    ],
    pageDescription:
      "We align your visual identity, creative content, and search presence so your business looks cohesive across every digital touchpoint.",
    closingNote:
      "Consistent visual storytelling backed by technical SEO and campaign clarity.",
    image: serviceBrandingImg,
    dark: false,
    accordionItems: [
      {
        question: "Brand Identity & Logo Design",
        answer:
          "Brand Identity Design, Logo Design, and Business Branding establishing memorable marks, cohesive palettes, and practical brand guidelines.",
      },
      {
        question: "Creative Content & Video Editing",
        answer:
          "Creative Content Development and Video Editing producing sharp product walkthroughs, launch visuals, and engaging storytelling assets.",
      },
      {
        question: "Social Media Creatives",
        answer:
          "Social Media Creatives crafted for consistent visual messaging across product launches, announcements, and ongoing brand channels.",
      },
      {
        question: "Digital Marketing & Website SEO",
        answer:
          "Digital Marketing and Website SEO Optimization improving technical search foundations, structured content, and organic discoverability.",
      },
    ],
  },
  {
    id: "product-engineering",
    index: "07",
    title: "Product Engineering & Startup Solutions",
    subtitle: "MVPs, Architecture & Long-Term Scaling",
    homeDescription:
      "End-to-end product engineering for founders and growing teams—from lean PoCs and startup MVPs to modernizing and scaling live systems.",
    features: [
      "Startup MVP",
      "PoC & Consulting",
      "End-to-End Product",
      "Modernization",
      "Scaling & Integrations",
    ],
    pageDescription:
      "Whether launching a new venture or evolving a mature platform, we act as your dedicated engineering partner from architecture planning through long-term scaling.",
    closingNote:
      "Focused execution that takes products from validated concept to resilient production.",
    image: serviceMvpImg,
    dark: true,
    accordionItems: [
      {
        question: "Startup MVP & PoC Development",
        answer:
          "Startup MVP Development and Proof of Concept (PoC) Development built lean to validate core hypotheses with real users quickly.",
      },
      {
        question: "End-to-End Product & Consulting",
        answer:
          "End-to-End Product Development, Product Architecture & Planning, and Technical Consulting guiding technology decisions and delivery milestones.",
      },
      {
        question: "Product Modernization & Integrations",
        answer:
          "Product Modernization and Third-Party Integrations upgrading aging systems and connecting critical payment, auth, and operational services.",
      },
      {
        question: "Product Maintenance & Scaling",
        answer:
          "Product Maintenance & Scaling ensuring ongoing code health, feature iteration, and infrastructure readiness as user adoption grows.",
      },
    ],
  },
];
