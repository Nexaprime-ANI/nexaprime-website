"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Store,
  Smartphone,
  Globe,
  BarChart3,
  Wallet,
  Tag,
  CheckCircle2,
  Layers,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { getApprovedProducts } from "@/config/products";

export default function ProductsShowcaseSection({ products: propProducts }) {
  const products = propProducts || getApprovedProducts();
  const ajubaju = products.find((p) => p.id === "ajubaju");
  const secondaryProducts = products.filter((p) => p.id !== "ajubaju");
  const [ajubajuView, setAjubajuView] = useState("customer");

  return (
    <section className="bg-white py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Products"
          title="Original Software Products Built for Real-World Scale"
          description="NexaPrime is a product-based technology company. Alongside engineering services, we conceptualize, architect, and build our own digital platforms."
        />

        {/* Flagship Product: AJUBAJU */}
        {ajubaju && (
          <Reveal className="mt-14 rounded-2xl border border-[#DCE8F5] bg-gradient-to-br from-[#F5F9FF] via-white to-[#EAF5FF]/60 p-6 sm:p-10 shadow-[0_16px_48px_rgba(7,59,131,0.06)]">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left Info */}
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full bg-[#0755B8] px-3 py-1 text-xs font-bold text-white">
                    Flagship Product
                  </span>
                  <span className="rounded-full border border-[#D4E6FA] bg-white px-3 py-1 text-xs font-semibold text-[#0755B8]">
                    {ajubaju.statusLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101828]">
                  {ajubaju.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#1677E8]">
                  {ajubaju.tagline}
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#667085]">
                  {ajubaju.shortDescription}
                </p>

                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ajubaju.capabilities
                    .filter((c) => c.visible)
                    .slice(0, 6)
                    .map((cap) => (
                      <div
                        key={cap.title}
                        className="flex items-start gap-2 text-sm text-[#101828]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#20B8E8] shrink-0 mt-0.5" />
                        <span className="font-medium">{cap.title}</span>
                      </div>
                    ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/products/ajubaju"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#073B83]"
                  >
                    <span>Explore Ajubaju</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#667085]">
                    {ajubaju.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="rounded-md border border-[#E5EDF5] bg-white px-2.5 py-1"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Interactive Product Preview */}
              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-md">
                  {/* Interactive View Switcher */}
                  <div className="flex items-center justify-between border-b border-[#E5EDF5] pb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#073B83]">
                      Platform Experience Preview
                    </span>
                    <div className="inline-flex rounded-lg bg-[#F5F9FF] p-1 border border-[#E5EDF5]">
                      <button
                        type="button"
                        onClick={() => setAjubajuView("customer")}
                        className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          ajubajuView === "customer"
                            ? "text-white"
                            : "text-[#667085] hover:text-[#101828]"
                        }`}
                      >
                        {ajubajuView === "customer" && (
                          <motion.span
                            layoutId="ajubajuToggle"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-md bg-[#0755B8] shadow-xs"
                          />
                        )}
                        <span className="relative z-10">Customer App</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAjubajuView("merchant")}
                        className={`relative rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          ajubajuView === "merchant"
                            ? "text-white"
                            : "text-[#667085] hover:text-[#101828]"
                        }`}
                      >
                        {ajubajuView === "merchant" && (
                          <motion.span
                            layoutId="ajubajuToggle"
                            transition={{ type: "spring", stiffness: 360, damping: 30 }}
                            className="absolute inset-0 rounded-md bg-[#0755B8] shadow-xs"
                          />
                        )}
                        <span className="relative z-10">Merchant App</span>
                      </button>
                    </div>
                  </div>

                  {/* Mockup Content */}
                  <motion.div
                    key={ajubajuView}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5 space-y-4"
                  >
                    {ajubajuView === "customer" ? (
                      <>
                        <div className="rounded-xl bg-gradient-to-r from-[#073B83] to-[#1677E8] p-4 text-white">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[11px] uppercase tracking-wider text-[#BFE5FF]">
                                Local Discovery
                              </p>
                              <p className="mt-0.5 text-base font-bold">
                                Explore Nearby Businesses &amp; Offers
                              </p>
                            </div>
                            <Smartphone className="h-6 w-6 text-[#20B8E8]" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF] p-3.5">
                            <Tag className="h-4 w-4 text-[#0755B8]" />
                            <p className="mt-2 text-xs font-bold text-[#101828]">
                              Product &amp; Offer Discovery
                            </p>
                            <p className="mt-1 text-[11px] text-[#667085]">
                              Browse verified local catalogs and deals
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF] p-3.5">
                            <Wallet className="h-4 w-4 text-[#20B8E8]" />
                            <p className="mt-2 text-xs font-bold text-[#101828]">
                              Connected Engagement
                            </p>
                            <p className="mt-1 text-[11px] text-[#667085]">
                              Wallet-ready &amp; direct merchant connect
                            </p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="rounded-xl bg-gradient-to-r from-[#0755B8] to-[#20B8E8] p-4 text-white">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[11px] uppercase tracking-wider text-[#EAF5FF]">
                                Merchant Suite
                              </p>
                              <p className="mt-0.5 text-base font-bold">
                                Storefront, Onboarding &amp; Dashboard
                              </p>
                            </div>
                            <Store className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF] p-3.5">
                            <Globe className="h-4 w-4 text-[#0755B8]" />
                            <p className="mt-2 text-xs font-bold text-[#101828]">
                              Merchant Mini-Websites
                            </p>
                            <p className="mt-1 text-[11px] text-[#667085]">
                              Instant digital presence for every store
                            </p>
                          </div>
                          <div className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF] p-3.5">
                            <BarChart3 className="h-4 w-4 text-[#1677E8]" />
                            <p className="mt-2 text-xs font-bold text-[#101828]">
                              Sales &amp; Business Dashboards
                            </p>
                            <p className="mt-1 text-[11px] text-[#667085]">
                              Manage catalogs, offers &amp; engagement
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Secondary / Configurable Products */}
        {secondaryProducts.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondaryProducts.map((product) => (
              <Reveal
                key={product.id}
                className="rounded-2xl border border-[#E5EDF5] bg-[#F5F9FF]/60 p-7 transition-all hover:border-[#1677E8]/40 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                      <Layers className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1677E8]">
                        {product.category}
                      </span>
                      <h3 className="text-xl font-bold text-[#101828]">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#D4E6FA] bg-white px-3 py-1 text-[11px] font-semibold text-[#0755B8]">
                    {product.statusLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#667085]">
                  {product.shortDescription}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md border border-[#E5EDF5] bg-white px-2.5 py-1 text-xs font-medium text-[#101828]"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            ))}

            {/* Future Product Architecture Card */}
            <Reveal
              delay={0.08}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-[#BFD8F5] bg-white p-7"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#20B8E8]">
                  Product Lab
                </span>
                <h3 className="mt-2 text-xl font-bold text-[#101828]">
                  Continuous Product Innovation
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#667085]">
                  Our product engineering team continuously researches emerging
                  business problems—exploring new SaaS, mobile, and AI-assisted
                  tools designed for practical adoption.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
                >
                  <span>Collaborate With Our Product Team</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
