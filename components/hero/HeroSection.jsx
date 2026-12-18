"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Smartphone, Sparkles } from "lucide-react";
import { companyConfig } from "@/config/company";

export default function HeroSection({
  heroHeadline = companyConfig.heroHeadline,
  heroSupporting = companyConfig.heroSupporting,
}) {
  const shouldReduceMotion = useReducedMotion();
  const isDefaultHeadline =
    heroHeadline === "Building the Technology Behind Tomorrow.";

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduceMotion ? 0.01 : 0.55,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const floatAnim = shouldReduceMotion
    ? {}
    : {
        animate: { y: [0, -8, 0] },
        transition: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
      };

  const floatDelayedAnim = shouldReduceMotion
    ? {}
    : {
        animate: { y: [0, 7, 0] },
        transition: { duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
      };

  return (
    <section className="relative overflow-hidden border-b border-[#E5EDF5] bg-white">
      {/* Subtle architectural background */}
      <div
        className="pointer-events-none absolute inset-0 bg-tech-grid opacity-35"
        aria-hidden="true"
      />
      <motion.div
        animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.55, 0.75, 0.55] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 right-0 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-[#EAF5FF] via-[#D4ECFF]/55 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <motion.div {...fadeUp(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-[#EAF5FF] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0755B8]">
                <span className="h-2 w-2 rounded-full bg-[#20B8E8]" />
                {companyConfig.heroSubtags}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
            >
              {isDefaultHeadline ? (
                <>
                  Building the Technology{" "}
                  <span className="text-brand-gradient">Behind Tomorrow.</span>
                </>
              ) : (
                heroHeadline
              )}
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#667085] sm:text-lg"
            >
              {heroSupporting}
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(7,85,184,0.22)] transition-all duration-200 hover:bg-[#073B83] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677E8]"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D0DFEF] bg-white px-6 py-3.5 text-sm font-semibold text-[#073B83] transition-all duration-200 hover:border-[#0755B8] hover:bg-[#F5F9FF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677E8]"
              >
                <span>Let&apos;s Build Something</span>
              </Link>
            </motion.div>

            {/* Simple 3-column Trust Strip */}
            <motion.div
              {...fadeUp(0.32)}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-[#E5EDF5] pt-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
                  Product DNA
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Original platforms &amp; SaaS
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
                  Full-Stack &amp; AI
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Web, mobile &amp; automation
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
                  Headquarters
                </p>
                <p className="mt-1 text-xs text-[#667085]">
                  Kolhapur, India
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Visual: Real Geometric N Centerpiece + Clean Floating Cards */}
          <div className="lg:col-span-6">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="relative mx-auto flex max-w-[500px] items-center justify-center py-6"
            >
              {/* Soft Orbit Ring */}
              <div
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] rounded-full border border-dashed border-[#C7DDF6]"
                aria-hidden="true"
              />

              {/* Central Real NexaPrime Mark Card */}
              <motion.div
                {...floatAnim}
                className="relative z-10 flex flex-col items-center justify-center rounded-3xl border border-[#DCE8F5] bg-white/95 px-10 py-9 shadow-[0_24px_60px_rgba(7,59,131,0.1)] backdrop-blur-xs"
              >
                <Image
                  src="/logo/nexaprime-mark.png"
                  alt="NexaPrime Official Geometric N Symbol"
                  width={136}
                  height={128}
                  className="h-28 w-auto object-contain sm:h-32"
                  priority
                />
                <span className="mt-4 font-heading text-base font-extrabold tracking-[0.06em] text-[#0F172A]">
                  NEXA PRIME
                </span>
                <span className="mt-0.5 text-[11px] font-semibold tracking-[0.2em] text-[#0755B8] uppercase">
                  Product Engineering
                </span>
              </motion.div>

              {/* Floating Pill Top-Left: Ajubaju */}
              <motion.div
                {...floatDelayedAnim}
                className="absolute -left-2 top-4 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-white px-4 py-3 shadow-[0_12px_28px_rgba(7,59,131,0.08)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                  <Smartphone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#101828]">Ajubaju Platform</p>
                  <p className="text-[11px] text-[#667085]">Local Commerce Ecosystem</p>
                </div>
              </motion.div>

              {/* Floating Pill Top-Right: AI & Automation */}
              <motion.div
                {...floatAnim}
                className="absolute -right-2 top-12 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-white px-4 py-3 shadow-[0_12px_28px_rgba(7,59,131,0.08)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#1677E8]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#101828]">AI &amp; Automation</p>
                  <p className="text-[11px] text-[#667085]">Intelligent Workflows</p>
                </div>
              </motion.div>

              {/* Floating Pill Bottom: Scalable SaaS */}
              <motion.div
                {...floatDelayedAnim}
                className="absolute bottom-0 right-4 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-white px-4 py-3 shadow-[0_12px_28px_rgba(7,59,131,0.08)]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#20B8E8]">
                  <Layers className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#101828]">Scalable SaaS &amp; APIs</p>
                  <p className="text-[11px] text-[#667085]">Cloud-Native Architecture</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
