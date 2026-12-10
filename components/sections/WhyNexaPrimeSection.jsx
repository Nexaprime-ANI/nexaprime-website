import { ShieldCheck } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { companyConfig } from "@/config/company";

export default function WhyNexaPrimeSection() {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Why NexaPrime"
          title="Why Businesses Choose NexaPrime"
          description="We combine the discipline of a product company with practical business engineering—delivering systems built for long-term reliability."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {companyConfig.whyNexaPrime.map((item, idx) => (
            <StaggerItem key={item.title}>
              <div className="h-full rounded-xl border border-[#E5EDF5] bg-white p-6 transition-all duration-200 hover:border-[#1677E8]/40 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-[#98A2B3]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-[#101828]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
