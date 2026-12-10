import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Layers,
  Palette,
  Webhook,
  Building2,
  ShoppingBag,
  CloudCog,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { StaggerContainer, StaggerItem } from "@/components/animations/MotionPrimitives";
import { servicesConfig } from "@/config/services";

const iconMap = {
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Layers,
  Palette,
  Webhook,
  Building2,
  ShoppingBag,
  CloudCog,
  ShieldCheck,
  Wrench,
};

export default function ServicesSection({ showAll = true }) {
  const items = showAll ? servicesConfig : servicesConfig.slice(0, 6);

  return (
    <section className="bg-[#F5F9FF] py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Engineering Capabilities"
          title="Software Engineering Services That Complement Our Product DNA"
          description="From custom software and full-stack web platforms to mobile applications, AI automation, and cloud infrastructure—we engineer reliable digital systems."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((service) => {
            const Icon = iconMap[service.icon] || Code2;
            return (
              <StaggerItem key={service.slug}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E5EDF5] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#1677E8]/50 hover:shadow-[0_14px_32px_rgba(7,59,131,0.08)]"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8] transition-colors group-hover:bg-[#0755B8] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#101828] group-hover:text-[#0755B8] transition-colors">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0755B8]">
                    <span>Explore Service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] transition-colors hover:border-[#0755B8] hover:bg-[#EAF5FF]/50"
          >
            <span>View All Engineering Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
