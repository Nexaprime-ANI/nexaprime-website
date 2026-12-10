export const portfolioConfig = [
  {
    slug: "ajubaju-local-commerce-platform",
    title: "Ajubaju — Local Business & Merchant Ecosystem",
    category: "Digital Platforms",
    industry: "Retail & Local Commerce",
    isPubliclyApproved: true,
    overview:
      "Ajubaju is NexaPrime's flagship digital local-business platform designed to connect neighborhood consumers with local merchants through dedicated mobile applications and web storefronts.",
    challenge:
      "Local merchants often lack an affordable, unified digital presence that combines product discovery, offer broadcasting, customer engagement, and business visibility without heavy technical overhead.",
    solution:
      "NexaPrime architected a dual-app ecosystem (Customer App & Merchant App) paired with auto-generated merchant mini-websites, structured onboarding, business dashboards, and digital wallet-related capabilities.",
    techStack: ["React Native", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "AWS"],
    highlights: [
      "Unified customer discovery and merchant management architecture",
      "Instant merchant mini-website generation from onboarding profile",
      "Modular dashboard and offer-publishing workflows",
    ],
    productLink: "/products/ajubaju",
  },
  {
    slug: "ems-enterprise-management-suite",
    title: "EMS — Modular Enterprise Management Software",
    category: "Enterprise Software",
    industry: "Business Operations",
    isPubliclyApproved: true,
    overview:
      "A structured internal operations and management platform engineered to replace fragmented spreadsheets with role-based workflows, centralized records, and configurable reporting.",
    challenge:
      "Growing organizations often struggle with scattered operational data across emails, sheets, and disconnected tools, slowing down coordination and accountability.",
    solution:
      "Designed a modular web platform with clear role-based access control, structured approval and tracking workflows, and clean API-ready architecture.",
    techStack: ["Next.js", "Node.js", "PostgreSQL", "REST APIs", "Docker"],
    highlights: [
      "Role-based permission boundaries and clean operational views",
      "Modular architecture adaptable to organizational workflows",
      "API-ready design for future system integrations",
    ],
    productLink: "/products/ems",
  },
  {
    slug: "ai-assisted-workflow-automation-architecture",
    title: "Intelligent Document & Workflow Automation Blueprint",
    category: "AI & Automation",
    industry: "Cross-Industry Enterprise",
    isPubliclyApproved: true,
    overview:
      "An internal NexaPrime engineering reference architecture for embedding Large Language Models and structured validation into business document intake and operational routing.",
    challenge:
      "Manual review of unstructured inquiries, forms, and operational documents creates delays and inconsistent categorization.",
    solution:
      "Built a guardrailed AI pipeline combining Python/Node orchestration, schema-validated extraction, and human-in-the-loop review interfaces.",
    techStack: ["Python", "Node.js", "Next.js", "AI API Integrations", "PostgreSQL"],
    highlights: [
      "Schema-validated structured outputs with human review gates",
      "Audit-friendly logging of automated classification steps",
      "Low-latency asynchronous processing architecture",
    ],
    productLink: "/services/ai-ml-development",
  },
];

export const portfolioCategories = [
  "All",
  "Digital Platforms",
  "Enterprise Software",
  "AI & Automation",
];

export function getApprovedPortfolio() {
  return portfolioConfig.filter((item) => item.isPubliclyApproved);
}

export function getPortfolioBySlug(slug) {
  return portfolioConfig.find((item) => item.slug === slug && item.isPubliclyApproved);
}
