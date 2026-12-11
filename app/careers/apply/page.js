import Breadcrumbs from "@/components/ui/Breadcrumbs";
import CareerApplicationForm from "@/components/forms/CareerApplicationForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Apply for Careers | NexaPrime Pvt. Ltd.",
  description:
    "Submit your engineering, design, or product career application to NexaPrime Pvt. Ltd. in Kolhapur, Maharashtra.",
  path: "/careers/apply",
});

export default async function CareerApplyPage({ searchParams }) {
  const params = await searchParams;
  const initialRole = typeof params?.role === "string" ? params.role : "";
  const initialDepartment =
    typeof params?.department === "string" ? params.department : "";

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-14 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Careers", href: "/careers" },
              { name: "Apply", href: "/careers/apply" },
            ]}
          />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
            Candidate Application
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#101828] sm:text-4xl lg:text-5xl">
            Apply to <span className="text-[#0755B8]">NexaPrime Pvt. Ltd.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#667085] sm:text-base">
            Complete the application form below to share your background,
            technical skills, and resume with our engineering and product team.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F9FF]/40 py-12 lg:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <CareerApplicationForm
            initialRole={initialRole}
            initialDepartment={initialDepartment}
          />
        </div>
      </section>
    </>
  );
}
