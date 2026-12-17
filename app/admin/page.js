import Link from "next/link";
import {
  Layers,
  FolderKanban,
  Briefcase,
  MessageSquare,
  BookOpen,
  ArrowRight,
  Database,
} from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getDashboardData() {
  try {
    const [
      productsCount,
      approvedProductsCount,
      projectsCount,
      jobsCount,
      applicationsCount,
      inquiriesCount,
      insightsCount,
      recentApplications,
      recentInquiries,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.product.count({ where: { isPubliclyApproved: true } }),
      prisma.project.count(),
      prisma.jobOpening.count({ where: { isPublished: true } }),
      prisma.candidateApplication.count(),
      prisma.contactInquiry.count(),
      prisma.insightArticle.count({ where: { isPublished: true } }),
      prisma.candidateApplication.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
      prisma.contactInquiry.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
      }),
    ]);

    return {
      dbConnected: true,
      stats: {
        productsCount,
        approvedProductsCount,
        projectsCount,
        jobsCount,
        applicationsCount,
        inquiriesCount,
        insightsCount,
      },
      recentApplications,
      recentInquiries,
    };
  } catch {
    return {
      dbConnected: false,
      stats: {
        productsCount: 0,
        approvedProductsCount: 0,
        projectsCount: 0,
        jobsCount: 0,
        applicationsCount: 0,
        inquiriesCount: 0,
        insightsCount: 0,
      },
      recentApplications: [],
      recentInquiries: [],
    };
  }
}

export default async function AdminDashboardPage() {
  const { dbConnected, stats, recentApplications, recentInquiries } =
    await getDashboardData();

  const cards = [
    {
      label: "Products",
      value: stats.productsCount,
      sub: `${stats.approvedProductsCount} publicly approved`,
      href: "/admin/products",
      icon: Layers,
    },
    {
      label: "Projects / Portfolio",
      value: stats.projectsCount,
      sub: "Case studies & builds",
      href: "/admin/portfolio",
      icon: FolderKanban,
    },
    {
      label: "Candidate Applications",
      value: stats.applicationsCount,
      sub: `${stats.jobsCount} active job openings`,
      href: "/admin/careers",
      icon: Briefcase,
    },
    {
      label: "Contact Inquiries",
      value: stats.inquiriesCount,
      sub: "Project & partner leads",
      href: "/admin/inquiries",
      icon: MessageSquare,
    },
    {
      label: "Published Insights",
      value: stats.insightsCount,
      sub: "Engineering blog articles",
      href: "/admin/insights",
      icon: BookOpen,
    },
  ];

  return (
    <AdminShell
      title="Dashboard Overview"
      subtitle="Manage NexaPrime's dynamic website content, products, projects, and recruitment."
    >
      {!dbConnected && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          <Database className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">MySQL Database Not Connected Yet</p>
            <p className="mt-1 text-xs leading-relaxed">
              Update <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">DATABASE_URL</code> in{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">.env</code>, run{" "}
              <code className="rounded bg-amber-100 px-1.5 py-0.5 font-mono">npx prisma db push</code>, and click{" "}
              <strong>Seed Default Content</strong> in the sidebar. Until then, public pages gracefully use the static config fallback.
            </p>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-xs transition-all hover:border-[#1677E8]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#667085]">
                  {card.label}
                </span>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-3 font-heading text-3xl font-extrabold text-[#101828]">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-[#667085]">{card.sub}</p>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 rounded-2xl border border-[#DCE8F5] bg-white p-6">
        <h2 className="text-base font-bold text-[#101828]">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#073B83]"
          >
            <span>Add / Edit Products</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D0DFEF] bg-[#F5F9FF] px-4 py-2.5 text-xs font-semibold text-[#0755B8] hover:border-[#0755B8]"
          >
            <span>Add / Edit Projects</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/admin/careers"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D0DFEF] bg-white px-4 py-2.5 text-xs font-semibold text-[#101828] hover:border-[#0755B8]"
          >
            <span>Manage Jobs &amp; Applications</span>
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D0DFEF] bg-white px-4 py-2.5 text-xs font-semibold text-[#101828] hover:border-[#0755B8]"
          >
            <span>Company Settings</span>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#101828]">
              Recent Applications
            </h2>
            <Link
              href="/admin/careers"
              className="text-xs font-semibold text-[#0755B8] hover:underline"
            >
              View all
            </Link>
          </div>
          {recentApplications.length === 0 ? (
            <p className="mt-4 text-xs text-[#667085]">
              No applications stored in MySQL yet.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#F1F5F9]">
              {recentApplications.map((app) => (
                <div key={app.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-semibold text-[#101828]">
                      {app.fullName}
                    </p>
                    <p className="text-xs text-[#667085]">{app.applyingFor}</p>
                  </div>
                  <span className="rounded-full bg-[#EAF5FF] px-2.5 py-1 text-[11px] font-semibold text-[#0755B8]">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#101828]">
              Recent Contact Inquiries
            </h2>
            <Link
              href="/admin/inquiries"
              className="text-xs font-semibold text-[#0755B8] hover:underline"
            >
              View all
            </Link>
          </div>
          {recentInquiries.length === 0 ? (
            <p className="mt-4 text-xs text-[#667085]">
              No contact inquiries stored in MySQL yet.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-[#F1F5F9]">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-semibold text-[#101828]">
                      {inq.name}
                    </p>
                    <p className="text-xs text-[#667085]">{inq.service}</p>
                  </div>
                  <span className="rounded-full bg-[#EAF5FF] px-2.5 py-1 text-[11px] font-semibold text-[#0755B8]">
                    {inq.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AdminShell>
  );
}
