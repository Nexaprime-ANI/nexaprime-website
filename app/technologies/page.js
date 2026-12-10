import { Check } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ConversionCtaSection from "@/components/sections/ConversionCtaSection";
import { technologiesConfig } from "@/config/technologies";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Technologies & Engineering Stack | NexaPrime Pvt. Ltd.",
  description:
    "Explore NexaPrime's technology capabilities across Next.js, React, Node.js, NestJS, Python, React Native, Flutter, PostgreSQL, MongoDB, AI/ML, and AWS.",
  path: "/technologies",
});

export default function TechnologiesPage() {
  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Technologies", href: "/technologies" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Engineering Stack
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Powered by <span className="text-[#0755B8]">Modern Technology</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              We select clean, maintainable, and scalable technologies tailored
              to each product&apos;s performance, security, and growth requirements.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {technologiesConfig.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF]/40 p-7 sm:p-8"
            >
              <h2 className="text-2xl font-bold text-[#101828]">{group.name}</h2>
              <p className="mt-2 text-sm text-[#667085]">{group.description}</p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-start gap-3 rounded-xl border border-[#E5EDF5] bg-white p-4"
                  >
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EAF5FF] text-[#0755B8]">
                      <Check className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#101828]">
                        {tech.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#667085]">{tech.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ConversionCtaSection />
    </>
  );
}
