import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getDynamicInsights } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Insights & Engineering Blog | NexaPrime Pvt. Ltd.",
  description:
    "Read technical articles and insights on product engineering, AI & automation, software architecture, mobile apps, and digital transformation from NexaPrime.",
  path: "/insights",
});

export default async function InsightsPage() {
  const posts = await getDynamicInsights();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Insights", href: "/insights" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Knowledge &amp; Perspectives
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Engineering &amp; Product{" "}
              <span className="text-[#0755B8]">Insights</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              Practical perspectives on product engineering, AI automation,
              scalable software architecture, and modern web/mobile development.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-7 md:grid-cols-2">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-2xl border border-[#E5EDF5] bg-[#F5F9FF]/40 p-7 transition-all hover:border-[#1677E8]/50 hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF5FF] px-3 py-1 font-semibold text-[#0755B8]">
                    <BookOpen className="h-3.5 w-3.5" />
                    {post.category}
                  </span>
                  <span className="text-[#667085]">
                    {post.publishedAt} &bull; {post.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#101828]">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="hover:text-[#0755B8] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5EDF5]">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
