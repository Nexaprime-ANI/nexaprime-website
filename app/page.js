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

export const metadata = buildMetadata({
  title: `${companyConfig.name} — ${companyConfig.tagline}`,
  description: companyConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ProductsShowcaseSection />
      <ServicesSection showAll={true} />
      <IndustriesSection />
      <TechStackSection />
      <WhyNexaPrimeSection />
      <ProcessTimelineSection />
      <ProductEngineeringSection />
      <PortfolioSection />
      <ConversionCtaSection />
    </>
  );
}
