import { MapPin, Mail, Phone, Clock, ShieldCheck } from "lucide-react";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import ContactForm from "@/components/forms/ContactForm";
import { getDynamicCompanySettings } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact NexaPrime Pvt. Ltd. — Kolhapur, Maharashtra, India",
  description:
    "Connect with NexaPrime Pvt. Ltd. in Kolhapur, Maharashtra, India to discuss product engineering, custom software, mobile apps, or AI solutions.",
  path: "/contact",
});

export default async function ContactPage() {
  const companyConfig = await getDynamicCompanySettings();

  return (
    <>
      <section className="border-b border-[#E5EDF5] bg-[#F5F9FF] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Get In Touch
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
              Let&apos;s Discuss Your{" "}
              <span className="text-[#0755B8]">Project or Product</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              Share your business challenge, product vision, or technical
              requirements. Our engineering team in Kolhapur will review your
              inquiry carefully.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#DCE8F5] bg-[#F5F9FF] p-7 space-y-6">
              <div>
                <h2 className="text-xl font-bold text-[#101828]">
                  {companyConfig.legalName}
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  {companyConfig.tagline}
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0755B8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#101828]">Headquarters</p>
                    <p className="text-[#667085]">
                      {companyConfig.location.isExactAddressPublic &&
                      companyConfig.location.addressLine
                        ? companyConfig.location.addressLine
                        : companyConfig.location.display}
                    </p>
                  </div>
                </div>

                {companyConfig.contact.isPhonePublic &&
                  companyConfig.contact.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="h-5 w-5 text-[#0755B8] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#101828]">Phone</p>
                        <a
                          href={`tel:${companyConfig.contact.phone.replace(/\s+/g, "")}`}
                          className="text-[#0755B8] hover:underline"
                        >
                          {companyConfig.contact.phone}
                        </a>
                      </div>
                    </div>
                  )}

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0755B8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#101828]">Email</p>
                    <a
                      href={`mailto:${companyConfig.contact.email}`}
                      className="text-[#0755B8] hover:underline"
                    >
                      {companyConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-[#0755B8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#101828]">Business Hours</p>
                    <p className="text-[#667085]">
                      {companyConfig.contact.workingHours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-[#E5EDF5] bg-white p-6">
              <ShieldCheck className="h-5 w-5 text-[#20B8E8] shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-[#667085]">
                {companyConfig.contact.responseSla} All project details shared
                through our contact form are treated confidentially.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
