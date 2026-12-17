import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getApprovedProducts } from "@/config/products";
import { getDynamicProductBySlug } from "@/lib/content";
import { buildMetadata, getSoftwareApplicationSchema } from "@/lib/seo";

export async function generateStaticParams() {
  return getApprovedProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getDynamicProductBySlug(slug);
  if (!product) return {};

  return buildMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/products/${product.slug}`,
  });
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getDynamicProductBySlug(slug);
  if (!product) notFound();

  const schema = getSoftwareApplicationSchema(product);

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
              { name: "Products", href: "/products" },
              { name: product.name, href: `/products/${product.slug}` },
            ]}
          />

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#0755B8] px-3.5 py-1 text-xs font-bold text-white">
                {product.category}
              </span>
              <span className="rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold text-[#0755B8]">
                {product.statusLabel}
              </span>
            </div>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-lg font-semibold text-[#1677E8]">
              {product.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
              {product.fullDescription}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
              >
                <span>Request Product Walkthrough</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] hover:border-[#0755B8]"
              >
                <span>All Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold text-[#101828]">
                Platform Capabilities
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {product.capabilities
                  .filter((c) => c.visible)
                  .map((cap) => (
                    <div
                      key={cap.title}
                      className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-6"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#1677E8]" />
                      <h3 className="mt-3 text-base font-bold text-[#101828]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                        {cap.description}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#DCE8F5] bg-[#F5F9FF] p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#073B83]">
                  Target Audience
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#101828]">
                  {product.audience.map((aud) => (
                    <li key={aud} className="font-medium">
                      &bull; {aud}
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-[#073B83]">
                  Platforms
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-[#E5EDF5] bg-white px-3 py-1 text-xs font-semibold text-[#101828]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <h3 className="mt-6 text-sm font-bold uppercase tracking-wider text-[#073B83]">
                  Architecture Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[#EAF5FF] px-2.5 py-1 text-xs font-semibold text-[#0755B8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#E5EDF5] bg-white p-5">
                <Info className="h-5 w-5 text-[#1677E8] shrink-0 mt-0.5" />
                <p className="text-xs leading-relaxed text-[#667085]">
                  {product.availabilityNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
