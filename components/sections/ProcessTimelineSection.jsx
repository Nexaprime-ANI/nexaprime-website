import SectionHeader from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { companyConfig } from "@/config/company";

export default function ProcessTimelineSection() {
  return (
    <section className="bg-[#F5F9FF] py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Methodology"
          title="A Structured 7-Step Development Process"
          description="Every product and engineering engagement follows a transparent, quality-focused lifecycle from initial discovery to post-launch evolution."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {companyConfig.processSteps.map((step) => (
            <StaggerItem key={step.number}>
              <div className="relative flex h-full flex-col rounded-xl border border-[#DCE8F5] bg-white p-6 shadow-xs transition-all hover:border-[#1677E8]/50 hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#073B83] to-[#1677E8] text-sm font-extrabold text-white">
                    {step.number}
                  </span>
                  <div className="h-px flex-1 ml-3 bg-gradient-to-r from-[#D4E6FA] to-transparent" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#101828]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
