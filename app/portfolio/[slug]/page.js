import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getApprovedPortfolio } from "@/config/portfolio";
import { getDynamicProjectBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  return getApprovedPortfolio().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await getDynamicProjectBySlug(slug);
  if (!item) return {};

  return buildMetadata({
    title: `${item.title} — Case Study | NexaPrime Pvt. Ltd.`,
    description: item.overview,
    path: `/portfolio/${item.slug}`,
  });
}

export default async function PortfolioDetailPage({ params }) {
  const { slug } = await params;
  const item = await getDynamicProjectBySlug(slug);
  if (!item) notFound();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Portfolio", href: "/portfolio" },
              { name: item.title, href: `/portfolio/${item.slug}` },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              {item.category} &bull; {item.industry}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              {item.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {item.overview}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-[#101828]">The Challenge</h2>
              <p className="mt-3 text-base leading-relaxed text-[#667085]">
                {item.challenge}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#101828]">
                Engineered Solution
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#667085]">
                {item.solution}
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[#101828]">
                Key Architectural Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#101828]">
                    <CheckCircle2 className="h-4 w-4 text-[#20B8E8] shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#073B83]">
                Technology Stack
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5EDF5] bg-white px-3 py-1 text-xs font-semibold text-[#0755B8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {item.productLink && (
                <div className="mt-6 pt-5 border-t border-[#DCE8F5]">
                  <Link
                    href={item.productLink}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                  >
                    <span>Explore Related Product / Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
