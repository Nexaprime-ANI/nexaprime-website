import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { careersConfig } from "@/config/careers";
import { getDynamicPublishedJobs } from "@/lib/content";
import { companyConfig } from "@/config/company";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers at NexaPrime Pvt. Ltd. — Kolhapur, Maharashtra",
  description:
    "Explore technology career opportunities and engineering culture at NexaPrime Pvt. Ltd. in Kolhapur, Maharashtra, India.",
  path: "/careers",
});

export default async function CareersPage() {
  const openRoles = await getDynamicPublishedJobs();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              <MapPin className="h-3.5 w-3.5 text-[#20B8E8]" />
              {companyConfig.location.display}
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              {careersConfig.headline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              {careersConfig.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5EDF5] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#101828]">
            Work at NexaPrime
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {careersConfig.culturePillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-[#E5EDF5] bg-[#F5F9FF]/50 p-6"
              >
                <Sparkles className="h-5 w-5 text-[#1677E8]" />
                <h3 className="mt-3 text-base font-bold text-[#101828]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          {/* Configurable Open Roles / Talent Disciplines */}
          <div className="mt-16 rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-8 sm:p-10">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#0755B8]" />
              <h2 className="text-2xl font-bold text-[#101828]">
                Current Opportunities
              </h2>
            </div>

            {openRoles.length > 0 ? (
              <div className="mt-6 space-y-4">
                {openRoles.map((role) => (
                  <Link
                    key={role.id}
                    href={`/careers/apply?role=${encodeURIComponent(role.title)}&department=${encodeURIComponent(role.department)}`}
                    className="group flex flex-col justify-between gap-4 rounded-xl border border-[#E5EDF5] bg-white p-6 transition-all hover:border-[#1677E8]/50 hover:shadow-md sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#0755B8]">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#667085]">
                        {role.department} &bull; {role.location}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white group-hover:bg-[#073B83]">
                      <span>Apply Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-4 space-y-6">
                <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
                  We do not have published role openings listed at this moment,
                  but we are always interested in connecting with passionate
                  engineers, designers, and product builders in the following
                  disciplines. Select a discipline below to submit your profile:
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {careersConfig.talentAreas.map((area) => (
                    <Link
                      key={area.title}
                      href={`/careers/apply?role=${encodeURIComponent(area.title)}&department=${encodeURIComponent(area.department)}`}
                      className="group flex flex-col justify-between rounded-xl border border-[#DCE8F5] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1677E8] hover:shadow-md"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#1677E8]">
                          {area.department}
                        </span>
                        <h3 className="mt-1.5 text-sm font-bold text-[#101828] group-hover:text-[#0755B8]">
                          {area.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                          {area.summary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0755B8]">
                        <span>Apply for this discipline</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/careers/apply"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#073B83]"
                  >
                    <span>Express Interest / Send Your Profile</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
