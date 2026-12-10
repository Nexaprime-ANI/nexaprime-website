import Breadcrumbs from "@/components/ui/Breadcrumbs";
import IndustriesSection from "@/components/industries/IndustriesSection";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Industries We Serve — Sector-Specific Software Solutions | NexaPrime",
  description:
    "Explore how NexaPrime Pvt. Ltd. designs digital products and software solutions across Healthcare, Education, Retail, Manufacturing, Finance, Logistics, Agriculture, and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Industries", href: "/industries" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Domain Expertise
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Technology Solutions Tailored to{" "}
              <span className="text-[#0755B8]">Industry Realities</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              Every sector has distinct workflows, compliance expectations, and
              user habits. We design software architectures aligned with how each
              industry operates.
            </p>
          </div>
        </div>
      </section>

      <IndustriesSection />
      <ConversionCtaSection />
    </>
  );
}
