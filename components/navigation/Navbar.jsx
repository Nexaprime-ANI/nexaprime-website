"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { navigationConfig } from "@/config/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleOpenMenu = (label) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(label);
  };

  const handleScheduleClose = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const activeNavItem = navigationConfig.mainNav.find(
    (item) => item.label === activeMenu && item.megaMenu
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#E5EDF5] bg-white/95 backdrop-blur-md shadow-[0_4px_24px_rgba(7,59,131,0.06)]"
          : "border-b border-[#E5EDF5]/80 bg-white"
      }`}
      onMouseLeave={handleScheduleClose}
    >
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-1">
          {navigationConfig.mainNav.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const hasMega = Boolean(item.megaMenu);

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  hasMega ? handleOpenMenu(item.label) : setActiveMenu(null)
                }
              >
                <Link
                  href={item.href}
                  aria-expanded={hasMega ? activeMenu === item.label : undefined}
                  onFocus={() =>
                    hasMega ? handleOpenMenu(item.label) : setActiveMenu(null)
                  }
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[13.5px] font-semibold transition-colors ${
                    isActive || activeMenu === item.label
                      ? "text-[#0755B8] bg-[#EAF5FF]/70"
                      : "text-[#101828] hover:text-[#0755B8] hover:bg-[#F5F9FF]"
                  }`}
                >
                  {item.label}
                  {hasMega && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        activeMenu === item.label ? "rotate-180 text-[#0755B8]" : "text-[#667085]"
                      }`}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href={navigationConfig.cta.href}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#073B83] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677E8]"
          >
            <span>{navigationConfig.cta.label}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex xl:hidden items-center justify-center rounded-lg border border-[#E5EDF5] bg-white p-2 text-[#101828] hover:bg-[#F5F9FF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu */}
      <AnimatePresence>
        {activeNavItem && (
          <motion.div
            key={activeNavItem.label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onMouseEnter={() => {
              if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
            }}
            onMouseLeave={handleScheduleClose}
            className="hidden xl:block absolute left-0 right-0 top-[74px] border-b border-[#E5EDF5] bg-white shadow-[0_20px_48px_rgba(7,59,131,0.1)]"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-8">
              <div className="col-span-4 rounded-xl bg-[#F5F9FF] border border-[#E5EDF5] p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0755B8]">
                    {activeNavItem.label}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#101828]">
                    {activeNavItem.megaMenu.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {activeNavItem.megaMenu.subtitle}
                  </p>
                </div>
                <Link
                  href={activeNavItem.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0755B8] hover:text-[#073B83]"
                >
                  <span>View all {activeNavItem.label.toLowerCase()}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="col-span-8 grid grid-cols-2 gap-3">
                {activeNavItem.megaMenu.items.map((sub) => (
                  <Link
                    key={sub.href + sub.label}
                    href={sub.href}
                    className="group rounded-lg border border-transparent p-3.5 transition-all hover:border-[#D4E6FA] hover:bg-[#F5F9FF]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#101828] group-hover:text-[#0755B8]">
                        {sub.label}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#1677E8] opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                      {sub.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden border-t border-[#E5EDF5] bg-white overflow-hidden"
          >
            <div className="max-h-[calc(100vh-74px)] overflow-y-auto px-4 py-4 space-y-1">
              {navigationConfig.mainNav.map((item) => {
                const hasMega = Boolean(item.megaMenu);
                const isExpanded = mobileExpanded === item.label;

                return (
                  <div key={item.label} className="border-b border-[#F1F5F9] last:border-0 pb-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="flex-1 py-2.5 text-sm font-semibold text-[#101828]"
                      >
                        {item.label}
                      </Link>
                      {hasMega && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(isExpanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-2 text-[#667085]"
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? "rotate-180 text-[#0755B8]" : ""
                            }`}
                          />
                        </button>
                      )}
                    </div>
                    {hasMega && isExpanded && (
                      <div className="mb-2 ml-3 space-y-1 border-l-2 border-[#D4E6FA] pl-3">
                        {item.megaMenu.items.map((sub) => (
                          <Link
                            key={sub.href + sub.label}
                            href={sub.href}
                            className="block py-1.5 text-xs font-medium text-[#667085] hover:text-[#0755B8]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3">
                <Link
                  href={navigationConfig.cta.href}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0755B8] px-4 py-3 text-sm font-semibold text-white"
                >
                  <span>{navigationConfig.cta.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
