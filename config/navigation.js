export const navigationConfig = {
  mainNav: [
    { label: "Home", href: "/" },
    {
      label: "Company",
      href: "/about",
      megaMenu: {
        title: "About NexaPrime",
        subtitle: "Product-based technology company headquartered in Kolhapur, Maharashtra.",
        items: [
          {
            label: "About NexaPrime",
            description: "Our story, vision, mission, and core engineering values.",
            href: "/about",
          },
          {
            label: "Our Approach",
            description: "7-step structured product and software engineering process.",
            href: "/about#approach",
          },
          {
            label: "Our Technology",
            description: "Modern full-stack, mobile, AI, and cloud capabilities.",
            href: "/technologies",
          },
          {
            label: "Careers",
            description: "Build meaningful products with our engineering team.",
            href: "/careers",
          },
        ],
      },
    },
    {
      label: "Products",
      href: "/products",
      megaMenu: {
        title: "NexaPrime Products",
        subtitle: "Original software platforms engineered to solve real-world business challenges.",
        items: [
          {
            label: "Our Products",
            description: "Explore all publicly showcased NexaPrime software platforms.",
            href: "/products",
          },
          {
            label: "Ajubaju Platform",
            description: "Connected local-business discovery for customers and merchants.",
            href: "/products/ajubaju",
          },
          {
            label: "EMS Software",
            description: "Modular enterprise management and workflow platform.",
            href: "/products/ems",
          },
          {
            label: "Product Development",
            description: "How we take ideas from discovery to scalable launch.",
            href: "/services/product-development",
          },
        ],
      },
    },
    {
      label: "Services",
      href: "/services",
      megaMenu: {
        title: "Engineering Services",
        subtitle: "Full-lifecycle software engineering complementary to our product DNA.",
        items: [
          {
            label: "Software Development",
            description: "Tailored software built around your business workflows.",
            href: "/services/software-development",
          },
          {
            label: "Web Development",
            description: "High-performance Next.js and React web platforms.",
            href: "/services/web-development",
          },
          {
            label: "Mobile App Development",
            description: "Android, iOS, and cross-platform mobile applications.",
            href: "/services/mobile-app-development",
          },
          {
            label: "AI & Machine Learning",
            description: "Intelligent automation, LLMs, and AI integrations.",
            href: "/services/ai-ml-development",
          },
          {
            label: "UI/UX Design",
            description: "User-centered interfaces, prototypes, and design systems.",
            href: "/services/ui-ux-design",
          },
          {
            label: "API Development",
            description: "Secure backend APIs and third-party integrations.",
            href: "/services/api-development",
          },
          {
            label: "Cloud & Integrations",
            description: "AWS infrastructure, Docker, and CI/CD automation.",
            href: "/services/cloud-devops",
          },
          {
            label: "Software Maintenance",
            description: "Ongoing optimization, updates, and technical support.",
            href: "/services/software-maintenance",
          },
        ],
      },
    },
    {
      label: "Industries",
      href: "/industries",
      megaMenu: {
        title: "Industries We Serve",
        subtitle: "Domain-aware digital solutions across 12 key sectors.",
        items: [
          { label: "Healthcare", description: "Patient portals & clinical workflows.", href: "/industries/healthcare" },
          { label: "Education", description: "EdTech platforms & campus systems.", href: "/industries/education" },
          { label: "Retail & E-Commerce", description: "Merchant discovery & storefronts.", href: "/industries/retail-ecommerce" },
          { label: "Manufacturing", description: "ERP, inventory & shop-floor tools.", href: "/industries/manufacturing" },
          { label: "Finance", description: "Secure onboarding & reporting.", href: "/industries/finance" },
          { label: "Logistics", description: "Fleet tracking & dispatch portals.", href: "/industries/logistics" },
          { label: "Agriculture", description: "AgriTech & rural supply workflows.", href: "/industries/agriculture" },
          { label: "Real Estate", description: "Property discovery & CRM pipelines.", href: "/industries/real-estate" },
          { label: "Hospitality", description: "Booking & guest experience apps.", href: "/industries/hospitality" },
          { label: "Startups & Enterprises", description: "MVPs to enterprise modernization.", href: "/industries/startups-enterprises" },
        ],
      },
    },
    { label: "Technologies", href: "/technologies" },
    { label: "Insights", href: "/insights" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  cta: {
    label: "Let's Discuss Your Project",
    href: "/contact",
  },
};
