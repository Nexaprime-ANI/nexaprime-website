import Link from "next/link";
import { ArrowRight, Compass, Target, HeartHandshake, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ProcessTimelineSection from "@/components/sections/ProcessTimelineSection";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getDynamicCompanySettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About NexaPrime Pvt. Ltd. — Product Engineering Company in Kolhapur",
  description:
    "Learn about NexaPrime Pvt. Ltd., a product-based technology company in Kolhapur, Maharashtra, India, building intelligent digital products and scalable software solutions.",
  path: "/about",
});

export default async function AboutPage() {
  const companyConfig = await getDynamicCompanySettings();

  return (
    <>
      {/* Hero */}
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About NexaPrime", href: "/about" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              <MapPin className="h-3.5 w-3.5 text-[#20B8E8]" />
              {companyConfig.location.display}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Technology That Transforms{" "}
              <span className="text-[#0755B8]">Ideas Into Impact.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {companyConfig.description}
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are & Storytelling */}
      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-bold text-[#101828]">Who We Are</h2>
              <p className="text-base leading-relaxed text-[#667085]">
                NexaPrime Pvt. Ltd. is a product-based technology startup
                headquartered in Kolhapur, Maharashtra, India. We exist to build
                software products, platforms, mobile applications, and intelligent
                digital solutions that solve real-world operational and commercial
                challenges.
              </p>
              <p className="text-base leading-relaxed text-[#667085]">
                Rather than operating solely as a conventional agency, we bring
                product-first thinking to everything we create—whether developing
                our own platforms like Ajubaju or engineering custom software
                ecosystems for partner organizations.
              </p>
              <div className="pt-2">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Vision & Mission */}
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0755B8] text-white">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#101828]">Our Vision</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                  {companyConfig.vision}
                </p>
              </div>

              <div className="rounded-2xl border border-[#DCE8F5] bg-white p-7 shadow-xs">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-[#101828]">Our Mission</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#667085] sm:text-base">
                  {companyConfig.mission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
              Culture &amp; Principles
            </span>
            <h2 className="mt-2 text-3xl font-bold text-[#101828]">
              Our Core Values
            </h2>
            <p className="mt-3 text-base text-[#667085]">
              The engineering and collaboration principles that guide our product
              decisions, team culture, and client partnerships.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {companyConfig.values.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border border-[#E5EDF5] bg-white p-6"
              >
                <HeartHandshake className="h-5 w-5 text-[#1677E8]" />
                <h3 className="mt-3 text-base font-bold text-[#101828]">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Approach */}
      <div id="approach">
        <ProcessTimelineSection />
      </div>

      <ConversionCtaSection />
    </>
  );
}
