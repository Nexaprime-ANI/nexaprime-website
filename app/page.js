import HeroSection from "@/components/hero/HeroSection";
import CompanyIntroSection from "@/components/sections/CompanyIntroSection";
import ProductsShowcaseSection from "@/components/products/ProductsShowcaseSection";
import ServicesSection from "@/components/services/ServicesSection";
import IndustriesSection from "@/components/industries/IndustriesSection";
import TechStackSection from "@/components/sections/TechStackSection";
import WhyNexaPrimeSection from "@/components/sections/WhyNexaPrimeSection";
import ProcessTimelineSection from "@/components/sections/ProcessTimelineSection";
import ProductEngineeringSection from "@/components/sections/ProductEngineeringSection";
import PortfolioSection from "@/components/portfolio/PortfolioSection";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { buildMetadata } from "@/lib/seo";
import { companyConfig } from "@/config/company";
import {
  getDynamicApprovedProducts,
  getDynamicApprovedProjects,
  getDynamicCompanySettings,
} from "@/lib/content";

export const metadata = buildMetadata({
  title: `${companyConfig.name} — ${companyConfig.tagline}`,
  description: companyConfig.description,
  path: "/",
});

export default async function HomePage() {
  const [settings, products, projects] = await Promise.all([
    getDynamicCompanySettings(),
    getDynamicApprovedProducts(),
    getDynamicApprovedProjects(),
  ]);

  const featuredProjects = projects.filter((p) => p.isFeaturedOnHome !== false);

  return (
    <>
      <HeroSection
        heroHeadline={settings.heroHeadline}
        heroSupporting={settings.heroSupporting}
      />
      <CompanyIntroSection />
      <ProductsShowcaseSection products={products} />
      <ServicesSection showAll={true} />
      <IndustriesSection />
      <TechStackSection />
      <WhyNexaPrimeSection />
      <ProcessTimelineSection />
      <ProductEngineeringSection />
      <PortfolioSection items={featuredProjects.length > 0 ? featuredProjects : projects} />
      <ConversionCtaSection />
    </>
  );
}
