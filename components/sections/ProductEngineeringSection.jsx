import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { companyConfig } from "@/config/company";

export default function ProductEngineeringSection() {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#DCE8F5] bg-gradient-to-br from-[#073B83] via-[#0755B8] to-[#1677E8] p-8 text-white shadow-[0_24px_60px_rgba(7,59,131,0.18)] sm:p-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#BFE5FF]">
                Product Philosophy
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                We Don&apos;t Just Build Software. We Build Products That Solve Problems.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#DCEBFF]">
                Traditional software delivery stops at handing over code. At
                NexaPrime, we think like product builders—combining user research,
                thoughtful UX, scalable architecture, and continuous iteration so
                every solution delivers lasting value.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#073B83] transition-colors hover:bg-[#EAF5FF]"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services/product-development"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
                >
                  <span>Product Engineering Services</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} direction="left" className="lg:col-span-6">
              <div className="rounded-xl border border-white/20 bg-white/10 p-6 backdrop-blur-xs">
                <p className="text-xs font-bold uppercase tracking-wider text-[#20B8E8]">
                  Our Product Lifecycle
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {companyConfig.productLifecycle.map((stage, idx) => (
                    <div
                      key={stage}
                      className="flex items-start gap-2.5 rounded-lg border border-white/15 bg-white/10 p-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#20B8E8] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#BFE5FF]">
                          Stage 0{idx + 1}
                        </span>
                        <p className="text-xs font-semibold text-white">{stage}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
