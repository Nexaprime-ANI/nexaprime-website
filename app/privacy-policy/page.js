import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { companyConfig } from "@/config/company";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy | NexaPrime Pvt. Ltd.",
  description:
    "Privacy Policy describing how NexaPrime Pvt. Ltd. handles website inquiries and user information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { name: "Home", href: "/" },
            { name: "Privacy Policy", href: "/privacy-policy" },
          ]}
        />
        <h1 className="text-3xl font-extrabold text-[#101828] sm:text-4xl">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#667085] sm:text-base">
          <p>
            {companyConfig.legalName} (&quot;NexaPrime&quot;, &quot;we&quot;,
            &quot;our&quot;) respects your privacy and is committed to protecting
            the information you share when visiting our corporate website or
            submitting an inquiry.
          </p>
          <h2 className="text-lg font-bold text-[#101828]">
            1. Information We Collect
          </h2>
          <p>
            When you submit our contact form, we collect the details you
            voluntarily provide—such as your name, email address, phone number,
            company name, and project description—solely to respond to your
            inquiry.
          </p>
          <h2 className="text-lg font-bold text-[#101828]">
            2. How We Use Information
          </h2>
          <p>
            We use submitted contact information to communicate regarding
            products, software engineering services, partnerships, or career
            inquiries. We do not sell or rent personal information to third
            parties.
          </p>
          <h2 className="text-lg font-bold text-[#101828]">
            3. Contact Us
          </h2>
          <p>
            For questions regarding this Privacy Policy, please reach out to{" "}
            <a
              href={`mailto:${companyConfig.contact.email}`}
              className="font-semibold text-[#0755B8] hover:underline"
            >
              {companyConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
