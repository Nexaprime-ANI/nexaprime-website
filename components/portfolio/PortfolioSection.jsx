import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { getApprovedPortfolio } from "@/config/portfolio";

export default function PortfolioSection({ items: propItems }) {
  const items = propItems || getApprovedPortfolio();

  return (
    <section className="bg-[#F5F9FF] py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio & Platforms"
          title="Featured Platforms & Engineering Case Studies"
          description="Explore our flagship software products and architectural blueprints engineered around real operational challenges."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.slug}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-7 shadow-xs transition-all hover:border-[#1677E8]/50 hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FF] px-3 py-1 text-xs font-semibold text-[#0755B8]">
                      <FolderKanban className="h-3.5 w-3.5" />
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-[#667085]">
                      {item.industry}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#101828]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                    {item.overview}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#E5EDF5] bg-[#F5F9FF] px-2.5 py-1 text-[11px] font-medium text-[#073B83]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-[#F1F5F9] pt-4">
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] hover:border-[#0755B8]"
          >
            <span>Explore Full Portfolio</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
