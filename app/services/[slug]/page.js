import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { servicesConfig, getServiceBySlug } from "@/config/services";
import { buildMetadata, getServiceSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return servicesConfig.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return buildMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const schema = getServiceSchema(service);
  const related = servicesConfig
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: service.shortName, href: `/services/${service.slug}` },
            ]}
          />

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Engineering Capability
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              {service.name}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {service.overview}
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
              >
                <span>Discuss {service.shortName}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] hover:border-[#0755B8]"
              >
                <span>All Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#101828]">
                What We Deliver
              </h2>
              <div className="mt-6 space-y-4">
                {service.capabilities.map((cap) => (
                  <div
                    key={cap}
                    className="flex items-start gap-3 rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-5"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#1677E8] shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-[#101828]">{cap}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-7">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#073B83]">
                  Typical Deliverables
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[#E5EDF5] bg-white px-4 py-2.5 text-sm font-semibold text-[#101828]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-16 border-t border-[#E5EDF5] pt-12">
            <h2 className="text-xl font-bold text-[#101828]">
              Related Engineering Services
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-xl border border-[#E5EDF5] bg-white p-5 transition-all hover:border-[#1677E8]/50 hover:shadow-md"
                >
                  <h3 className="text-base font-bold text-[#101828]">
                    {rel.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#667085]">
                    {rel.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
