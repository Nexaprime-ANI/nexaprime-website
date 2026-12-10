"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { technologiesConfig } from "@/config/technologies";

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState(technologiesConfig[0].id);
  const currentGroup =
    technologiesConfig.find((g) => g.id === activeTab) || technologiesConfig[0];

  return (
    <section className="bg-[#F5F9FF] py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technology Expertise"
          title="Powered by Modern Technology"
          description="We work with proven, modern frameworks, databases, AI ecosystems, and cloud tools to build fast, maintainable, and scalable software."
        />

        {/* Category Tabs with smooth layoutId pill */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {technologiesConfig.map((group) => {
            const isActive = group.id === activeTab;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveTab(group.id)}
                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-white"
                    : "border border-[#E5EDF5] bg-white text-[#667085] hover:border-[#1677E8]/40 hover:text-[#0755B8]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTechTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#0755B8] shadow-sm"
                  />
                )}
                <span className="relative z-10">{group.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Stack Panel */}
        <motion.div
          key={currentGroup.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-2xl border border-[#DCE8F5] bg-white p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5EDF5] pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-[#101828]">
                {currentGroup.name}
              </h3>
              <p className="mt-1 text-sm text-[#667085]">
                {currentGroup.description}
              </p>
            </div>
            <Link
              href="/technologies"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0755B8] hover:text-[#073B83]"
            >
              <span>Full Tech Stack</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {currentGroup.items.map((tech, idx) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.03 }}
                className="flex items-start gap-3 rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/60 p-4 transition-all hover:border-[#1677E8]/40 hover:bg-white hover:shadow-xs"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#EAF5FF] text-[#0755B8]">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#101828]">{tech.name}</p>
                  <p className="mt-0.5 text-xs text-[#667085]">{tech.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
