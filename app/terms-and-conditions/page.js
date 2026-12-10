import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { companyConfig } from "@/config/company";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms & Conditions | NexaPrime Pvt. Ltd.",
  description:
    "Terms and Conditions governing the use of the NexaPrime Pvt. Ltd. corporate website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Terms & Conditions", href: "/terms-and-conditions" },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#101828] sm:text-4xl">
          Terms &amp; Conditions
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#667085] sm:text-base">
          <p>
            By accessing this website operated by {companyConfig.legalName},
            headquartered in {companyConfig.location.display}, you agree to
            comply with these Terms &amp; Conditions.
          </p>
          <h2 className="text-lg font-bold text-[#101828]">
            1. Intellectual Property
          </h2>
          <p>
            All NexaPrime trademarks, logos, product descriptions, graphics, and
            written content on this website remain the intellectual property of{" "}
            {companyConfig.legalName} unless otherwise stated.
          </p>
          <h2 className="text-lg font-bold text-[#101828]">
            2. Informational Purpose
          </h2>
          <p>
            Product capabilities, service descriptions, and technical articles
            are provided for informational purposes. Specific project scopes,
            timelines, and product availability are governed by formal written
            agreements.
          </p>
        </div>
      </div>
    </section>
  );
}
