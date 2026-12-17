"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Layers,
  FolderKanban,
  Briefcase,
  MessageSquare,
  BookOpen,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
  Database,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Layers },
  { label: "Projects / Portfolio", href: "/admin/portfolio", icon: FolderKanban },
  { label: "Careers & Applications", href: "/admin/careers", icon: Briefcase },
  { label: "Contact Inquiries", href: "/admin/inquiries", icon: MessageSquare },
  { label: "Insights / Blog", href: "/admin/insights", icon: BookOpen },
  { label: "Company Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminShell({ children, title, subtitle }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [toast, setToast] = useState("");

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleSeed = async () => {
    setSeeding(true);
    setToast("");
    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const data = await res.json();
      setToast(res.ok ? data.message : data.error || "Seed failed.");
      if (res.ok) router.refresh();
    } catch {
      setToast("Unable to connect to MySQL.");
    } finally {
      setSeeding(false);
      setTimeout(() => setToast(""), 4500);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FF] text-[#101828]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#073B83]/20 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E5EDF5] bg-white transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[70px] items-center justify-between border-b border-[#E5EDF5] px-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image
              src="/logo/nexaprime-mark.png"
              alt="NexaPrime"
              width={32}
              height={30}
              className="h-7 w-auto object-contain"
            />
            <div className="leading-none">
              <span className="font-heading text-sm font-extrabold tracking-wide text-[#0F172A]">
                NEXA PRIME
              </span>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-widest text-[#0755B8]">
                Admin Panel
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#667085] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#EAF5FF] text-[#0755B8]"
                    : "text-[#475569] hover:bg-[#F5F9FF] hover:text-[#101828]"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E5EDF5] p-3 space-y-1.5">
          <button
            type="button"
            onClick={handleSeed}
            disabled={seeding}
            className="flex w-full items-center gap-2.5 rounded-xl border border-[#DCE8F5] bg-[#F5F9FF] px-3.5 py-2 text-xs font-semibold text-[#0755B8] hover:bg-[#EAF5FF] disabled:opacity-60"
          >
            <Database className="h-3.5 w-3.5" />
            <span>{seeding ? "Seeding MySQL..." : "Seed Default Content"}</span>
          </button>

          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#475569] hover:bg-[#F5F9FF]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Live Site</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-xs font-semibold text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-[#E5EDF5] bg-white/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-[#E5EDF5] p-2 text-[#101828] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-bold text-[#101828] sm:text-xl">
                {title}
              </h1>
              {subtitle && (
                <p className="hidden text-xs text-[#667085] sm:block">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {toast && (
            <span className="rounded-lg border border-[#D4E6FA] bg-[#EAF5FF] px-3 py-1.5 text-xs font-semibold text-[#0755B8]">
              {toast}
            </span>
          )}
        </header>

        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
