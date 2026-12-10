import { companyConfig } from "@/config/company";

export function buildMetadata({
  title,
  description,
  path = "/",
  type = "website",
}) {
  const fullTitle = title.includes("NexaPrime")
    ? title
    : `${title} | ${companyConfig.name}`;
  const url = `${companyConfig.siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: companyConfig.name,
      locale: "en_IN",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "Corporation"],
    name: companyConfig.legalName,
    alternateName: companyConfig.shortName,
    url: companyConfig.siteUrl,
    logo: `${companyConfig.siteUrl}/logo/nexaprime-logo.png`,
    description: companyConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: companyConfig.location.city,
      addressRegion: companyConfig.location.state,
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: companyConfig.contact.email,
      availableLanguage: ["English", "Hindi", "Marathi"],
    },
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: companyConfig.name,
    url: companyConfig.siteUrl,
    description: companyConfig.description,
    publisher: {
      "@type": "Organization",
      name: companyConfig.legalName,
    },
  };
}

export function getBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${companyConfig.siteUrl}${item.href}`,
    })),
  };
}

export function getSoftwareApplicationSchema(product) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: product.platforms.join(", "),
    description: product.shortDescription,
    url: `${companyConfig.siteUrl}/products/${product.slug}`,
    creator: {
      "@type": "Organization",
      name: companyConfig.legalName,
    },
  };
}

export function getServiceSchema(service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.overview,
    provider: {
      "@type": "Organization",
      name: companyConfig.legalName,
      address: {
        "@type": "PostalAddress",
        addressLocality: companyConfig.location.city,
        addressRegion: companyConfig.location.state,
        addressCountry: "IN",
      },
    },
    url: `${companyConfig.siteUrl}/services/${service.slug}`,
  };
}

export function getArticleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: {
      "@type": "Organization",
      name: companyConfig.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: companyConfig.legalName,
      logo: {
        "@type": "ImageObject",
        url: `${companyConfig.siteUrl}/logo/nexaprime-logo.png`,
      },
    },
    mainEntityOfPage: `${companyConfig.siteUrl}/insights/${article.slug}`,
  };
}
