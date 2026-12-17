import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getDynamicApprovedProjects } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio & Case Studies | NexaPrime Pvt. Ltd.",
  description:
    "Explore approved NexaPrime software platforms, digital ecosystems, and engineering case studies.",
  path: "/portfolio",
});

export default async function PortfolioPage() {
  const items = await getDynamicApprovedProjects();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Portfolio", href: "/portfolio" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Our Work
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Platforms &amp; Engineering{" "}
              <span className="text-[#0755B8]">Case Studies</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              A closer look at the software platforms and architectural solutions
              designed and engineered by NexaPrime Pvt. Ltd.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF]/40 p-7"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FF] px-3 py-1 text-xs font-semibold text-[#0755B8]">
                  <FolderKanban className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <h2 className="mt-4 text-xl font-bold text-[#101828]">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs font-semibold text-[#1677E8]">
                  {item.industry}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  {item.overview}
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E5EDF5] bg-white px-2.5 py-1 text-[11px] font-medium text-[#073B83]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EDF5]">
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                >
                  <span>View Case Study</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
