export const productsConfig = [
  {
    id: "ajubaju",
    slug: "ajubaju",
    name: "Ajubaju",
    category: "Digital Local-Business Platform",
    tagline: "Connecting Local Businesses & Customers Through Smart Discovery",
    shortDescription:
      "Ajubaju is a digital platform designed to bring local businesses and customers closer through connected discovery, merchant experiences, and digital business tools.",
    fullDescription:
      "Built by NexaPrime Pvt. Ltd., Ajubaju bridges the gap between neighborhood commerce and modern digital convenience. The platform is architected around dedicated customer and merchant mobile experiences, enabling local businesses to establish a digital presence, showcase offerings, and engage their surrounding community.",
    // Configurable visibility & availability flags
    isPubliclyApproved: true,
    statusLabel: "Flagship Platform • In Active Development",
    availabilityNote:
      "Platform capabilities and rollout availability are being introduced progressively.",
    platforms: ["Android", "iOS", "Web"],
    audience: ["Local Merchants & Retailers", "Neighborhood Consumers", "Service Providers"],
    capabilities: [
      {
        title: "Customer Mobile Application",
        description:
          "Intuitive mobile experience for discovering nearby businesses, browsing products, and exploring local offers.",
        visible: true,
      },
      {
        title: "Merchant Mobile Application",
        description:
          "Dedicated merchant app for managing business profiles, catalog items, offers, and customer interactions.",
        visible: true,
      },
      {
        title: "Merchant Onboarding & Profiles",
        description:
          "Streamlined onboarding workflows and structured digital business profiles with key store details.",
        visible: true,
      },
      {
        title: "Product & Offer Discovery",
        description:
          "Location-aware discovery helping customers find relevant products, services, and merchant promotions nearby.",
        visible: true,
      },
      {
        title: "Merchant Mini-Websites",
        description:
          "Shareable web storefronts giving every onboarded merchant an instant, clean online presence.",
        visible: true,
      },
      {
        title: "Sales & Business Dashboards",
        description:
          "Structured operational views designed to help merchants track engagement, catalog activity, and business insights.",
        visible: true,
      },
      {
        title: "Customer Engagement & Digital Wallet Capabilities",
        description:
          "Built-in engagement workflows and digital wallet-related capabilities designed for connected local commerce.",
        visible: true,
      },
    ],
    techStack: ["React Native", "Next.js", "Node.js", "REST APIs", "PostgreSQL", "Cloud Infrastructure"],
    seo: {
      title: "Ajubaju — Local Business & Merchant Discovery Platform | NexaPrime Pvt. Ltd.",
      description:
        "Explore Ajubaju by NexaPrime Pvt. Ltd., a digital local-business platform connecting customers and merchants with discovery, mini-websites, and mobile experiences.",
    },
  },
  {
    id: "ems",
    slug: "ems",
    name: "EMS Software",
    category: "Enterprise Management Software",
    tagline: "Structured Operations & Management Platform",
    shortDescription:
      "A modular management software platform engineered by NexaPrime to streamline internal workflows, coordination, and operational visibility.",
    fullDescription:
      "EMS Software is a configurable NexaPrime software solution focused on helping organizations bring structure to day-to-day operations, role-based workflows, and centralized record management.",
    // Configurable flag: set to false to hide from public product listings if not approved for public presentation
    isPubliclyApproved: true,
    statusLabel: "Configurable Product Showcase",
    availabilityNote:
      "Detailed module scope and deployment options are shared directly during consultation.",
    platforms: ["Web Application", "Cloud / On-Premise"],
    audience: ["Growing Businesses", "Operations Teams", "Enterprises"],
    capabilities: [
      {
        title: "Centralized Workflow Management",
        description:
          "Structured modules designed to organize day-to-day operational tasks and team coordination.",
        visible: true,
      },
      {
        title: "Role-Based Access & Security",
        description:
          "Clean permission boundaries ensuring teams see and manage the exact data relevant to their roles.",
        visible: true,
      },
      {
        title: "Configurable Reporting Views",
        description:
          "Clear operational summaries and structured data views tailored to organizational requirements.",
        visible: true,
      },
      {
        title: "API-Ready Architecture",
        description:
          "Designed to integrate cleanly with existing business tools and organizational systems.",
        visible: true,
      },
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    seo: {
      title: "EMS Software — Enterprise Management Solution | NexaPrime Pvt. Ltd.",
      description:
        "Learn about EMS Software by NexaPrime Pvt. Ltd., a modular software platform designed for structured business operations and workflow management.",
    },
  },
];

export function getApprovedProducts() {
  return productsConfig.filter((product) => product.isPubliclyApproved);
}

export function getProductBySlug(slug) {
  return productsConfig.find(
    (product) => product.slug === slug && product.isPubliclyApproved
  );
}
