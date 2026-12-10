import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function ConversionCtaSection({
  title = "Ready to Build Your Next Digital Product or Software Platform?",
  description = "Partner with NexaPrime Pvt. Ltd. in Kolhapur to turn complex business requirements into scalable, modern technology.",
}) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-2xl border border-[#D4E6FA] bg-[#F5F9FF] p-8 sm:p-12 lg:p-14">
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
                <MessageSquare className="h-3.5 w-3.5 text-[#20B8E8]" />
                Start a Conversation
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101828] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#667085] sm:text-lg">
                {description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#073B83]"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-6 py-3.5 text-sm font-semibold text-[#073B83] transition-colors hover:border-[#0755B8]"
              >
                <span>View Our Products</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
