import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { industriesConfig, getIndustryBySlug } from "@/config/industries";
import { getServiceBySlug } from "@/config/services";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return industriesConfig.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  return buildMetadata({
    title: `${industry.name} Software & Digital Solutions | NexaPrime Pvt. Ltd.`,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const relatedServices = industry.relatedServices
    .map((s) => getServiceBySlug(s))
    .filter(Boolean);

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Industries", href: "/industries" },
              { name: industry.shortName, href: `/industries/${industry.slug}` },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Industry Solutions
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              {industry.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {industry.summary}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* Challenges */}
            <div className="rounded-2xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-7">
              <h2 className="text-xl font-bold text-[#101828]">
                Common Industry Challenges
              </h2>
              <ul className="mt-5 space-y-3">
                {industry.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5 text-sm text-[#667085]">
                    <AlertCircle className="h-4 w-4 text-[#0755B8] shrink-0 mt-0.5" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Digital Solutions */}
            <div className="rounded-2xl border border-[#DCE8F5] bg-white p-7 shadow-xs">
              <h2 className="text-xl font-bold text-[#101828]">
                Potential Digital Solutions
              </h2>
              <ul className="mt-5 space-y-3">
                {industry.solutions.map((sol) => (
                  <li key={sol} className="flex items-start gap-2.5 text-sm text-[#101828]">
                    <CheckCircle2 className="h-4 w-4 text-[#20B8E8] shrink-0 mt-0.5" />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Opportunities */}
          <div className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-7">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0755B8]">
              <Sparkles className="h-4 w-4 text-[#20B8E8]" />
              <span>Technology Opportunities</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {industry.opportunities.map((opp) => (
                <div
                  key={opp}
                  className="rounded-xl border border-[#E5EDF5] bg-white p-4 text-sm font-medium text-[#101828]"
                >
                  {opp}
                </div>
              ))}
            </div>
          </div>

          {/* Related Services */}
          {relatedServices.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-[#101828]">
                Relevant Engineering Services
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                {relatedServices.map((srv) => (
                  <Link
                    key={srv.slug}
                    href={`/services/${srv.slug}`}
                    className="rounded-xl border border-[#E5EDF5] bg-white p-5 transition-all hover:border-[#1677E8]/50 hover:shadow-md"
                  >
                    <h3 className="text-base font-bold text-[#101828]">
                      {srv.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#667085]">
                      {srv.shortDescription}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0755B8]">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
