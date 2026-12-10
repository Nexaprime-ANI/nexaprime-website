import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ServicesSection from "@/components/services/ServicesSection";
import ProcessTimelineSection from "@/components/sections/ProcessTimelineSection";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Software & Product Engineering Services | NexaPrime Pvt. Ltd.",
  description:
    "Explore NexaPrime's full-lifecycle software engineering services: custom software, web apps, mobile apps, AI/ML, UI/UX, APIs, Cloud & DevOps, and QA.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Engineering Services
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Software Engineering Built With{" "}
              <span className="text-[#0755B8]">Product Discipline</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              Alongside our own technology products, NexaPrime partners with
              businesses to design, build, integrate, and scale custom software,
              web, mobile, and AI-powered systems.
            </p>
          </div>
        </div>
      </section>

      <ServicesSection showAll={true} />
      <ProcessTimelineSection />
      <ConversionCtaSection />
    </>
  );
}
