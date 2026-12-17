import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { getDynamicApprovedProducts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Our Products — Software Platforms by NexaPrime Pvt. Ltd.",
  description:
    "Explore technology products developed by NexaPrime Pvt. Ltd., including Ajubaju and modular enterprise software solutions.",
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getDynamicApprovedProducts();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Products", href: "/products" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Product Innovation
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Technology Products Built by{" "}
              <span className="text-[#0755B8]">NexaPrime</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              As a product-based technology company, we invest deeply in building
              platforms that solve real-world business and consumer challenges.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF]/50 p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0755B8] px-3 py-1 text-xs font-bold text-white">
                      <Layers className="h-3.5 w-3.5" />
                      {product.category}
                    </span>
                    <span className="rounded-full border border-[#D4E6FA] bg-white px-3 py-1 text-xs font-semibold text-[#0755B8]">
                      {product.statusLabel}
                    </span>
                  </div>

                  <h2 className="mt-4 text-3xl font-extrabold text-[#101828]">
                    {product.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-[#1677E8]">
                    {product.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#667085]">
                    {product.fullDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {product.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-md border border-[#E5EDF5] bg-white px-3 py-1 text-xs font-semibold text-[#101828]"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#DCE8F5] bg-white p-6">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#073B83]">
                    Key Capabilities
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {product.capabilities
                      .filter((c) => c.visible)
                      .map((cap) => (
                        <li
                          key={cap.title}
                          className="flex items-start gap-2.5 text-sm text-[#101828]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#20B8E8] shrink-0 mt-0.5" />
                          <span>{cap.title}</span>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
