import Link from "next/link";
import { ArrowRight, Briefcase, Sparkles, MapPin } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { careersConfig } from "@/config/careers";
import { companyConfig } from "@/config/company";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers at NexaPrime Pvt. Ltd. — Kolhapur, Maharashtra",
  description:
    "Explore technology career opportunities and engineering culture at NexaPrime Pvt. Ltd. in Kolhapur, Maharashtra, India.",
  path: "/careers",
});

export default function CareersPage() {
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

          {/* Configurable Open Roles */}
          <div className="mt-16 rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-8 sm:p-10">
            <div className="flex items-center gap-2.5">
              <Briefcase className="h-5 w-5 text-[#0755B8]" />
              <h2 className="text-2xl font-bold text-[#101828]">
                Current Opportunities
              </h2>
            </div>

            {careersConfig.openRoles.length > 0 ? (
              <div className="mt-6 space-y-4">
                {careersConfig.openRoles.map((role) => (
                  <div
                    key={role.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-[#E5EDF5] bg-white p-6 sm:flex-row sm:items-center"
                  >
                    <div>
                      <h3 className="text-lg font-bold text-[#101828]">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#667085]">
                        {role.department} &bull; {role.location}
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#073B83]"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 space-y-5">
                <p className="text-sm leading-relaxed text-[#667085] sm:text-base">
                  We do not have published role openings listed at this moment,
                  but we are always interested in connecting with passionate
                  engineers, designers, and product builders in the following
                  disciplines:
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {careersConfig.talentAreas.map((area) => (
                    <div
                      key={area}
                      className="rounded-lg border border-[#E5EDF5] bg-white px-4 py-3 text-sm font-medium text-[#101828]"
                    >
                      {area}
                    </div>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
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
