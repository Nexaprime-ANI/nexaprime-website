import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { insightsConfig } from "@/config/insights";
import { getDynamicInsightBySlug } from "@/lib/content";
import { buildMetadata, getArticleSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return insightsConfig.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getDynamicInsightBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: `${post.title} | NexaPrime Insights`,
    description: post.excerpt,
    path: `/insights/${post.slug}`,
    type: "article",
  });
}

export default async function InsightArticlePage({ params }) {
  const { slug } = await params;
  const post = await getDynamicInsightBySlug(slug);
  if (!post) notFound();

  const schema = getArticleSchema(post);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article>
        <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-14 lg:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Insights", href: "/insights" },
                { name: post.category, href: `/insights/${post.slug}` },
              ]}
            />
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0755B8]">
              <span className="rounded-full bg-white border border-[#D4E6FA] px-3 py-1">
                {post.category}
              </span>
              <span className="text-[#667085]">
                {post.publishedAt} &bull; {post.readTime}
              </span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101828] sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
              {post.excerpt}
            </p>
          </div>
        </section>

        <section className="bg-white py-14 lg:py-16 border-b border-[#E5EDF5]">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
            {post.content.map((para, idx) => (
              <p
                key={idx}
                className="text-base leading-[1.8] text-[#101828] sm:text-[17px]"
              >
                {para}
              </p>
            ))}

            <div className="pt-8 border-t border-[#E5EDF5]">
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to All Insights</span>
              </Link>
            </div>
          </div>
        </section>
      </article>

      <ConversionCtaSection />
    </>
  );
}
