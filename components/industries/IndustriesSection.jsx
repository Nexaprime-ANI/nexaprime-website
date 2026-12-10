import Link from "next/link";
import {
  ArrowRight,
  HeartPulse,
  GraduationCap,
  Store,
  Factory,
  Landmark,
  Truck,
  Sprout,
  Building,
  Hotel,
  Car,
  Clapperboard,
  Rocket,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { industriesConfig } from "@/config/industries";

const industryIconMap = {
  HeartPulse,
  GraduationCap,
  Store,
  Factory,
  Landmark,
  Truck,
  Sprout,
  Building,
  Hotel,
  Car,
  Clapperboard,
  Rocket,
};

export default function IndustriesSection() {
  return (
    <section className="bg-white py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Technology Solutions Across Industries"
          description="We analyze sector-specific operational challenges to design practical software platforms, mobile tools, and intelligent automation across diverse industries."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industriesConfig.map((industry) => {
            const Icon = industryIconMap[industry.icon] || Building;
            return (
              <StaggerItem key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-5 transition-all duration-200 hover:border-[#1677E8]/50 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8] transition-colors group-hover:bg-[#0755B8] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-sm font-bold text-[#101828] group-hover:text-[#0755B8]">
                        {industry.name}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#667085]">
                      {industry.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0755B8]">
                    <span>Explore Solutions</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
