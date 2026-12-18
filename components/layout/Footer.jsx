import Link from "next/link";
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { companyConfig as defaultConfig } from "@/config/company";

export default function Footer({ settings }) {
  const companyConfig = settings || defaultConfig;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5EDF5] bg-[#F5F9FF] text-[#101828]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="stacked" />
            <p className="text-sm font-semibold text-[#0755B8]">
              {companyConfig.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#667085] max-w-sm">
              {companyConfig.description}
            </p>
            <div className="space-y-2 pt-2 text-sm text-[#667085]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#0755B8] shrink-0 mt-0.5" />
                <span>
                  {companyConfig.location.isExactAddressPublic &&
                  companyConfig.location.addressLine
                    ? companyConfig.location.addressLine
                    : companyConfig.location.display}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#0755B8] shrink-0" />
                <a
                  href={`mailto:${companyConfig.contact.email}`}
                  className="hover:text-[#0755B8] transition-colors"
                >
                  {companyConfig.contact.email}
                </a>
              </div>
              {companyConfig.contact.isPhonePublic &&
                companyConfig.contact.phone && (
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#0755B8] shrink-0" />
                    <a
                      href={`tel:${companyConfig.contact.phone.replace(/\s+/g, "")}`}
                      className="hover:text-[#0755B8] transition-colors"
                    >
                      {companyConfig.contact.phone}
                    </a>
                  </div>
                )}
            </div>
          </div>

          {/* Company & Products */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101828]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#667085]">
              <li><Link href="/about" className="hover:text-[#0755B8]">About NexaPrime</Link></li>
              <li><Link href="/products" className="hover:text-[#0755B8]">Our Products</Link></li>
              <li><Link href="/products/ajubaju" className="hover:text-[#0755B8]">Ajubaju Platform</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#0755B8]">Case Studies</Link></li>
              <li><Link href="/insights" className="hover:text-[#0755B8]">Insights</Link></li>
              <li><Link href="/careers" className="hover:text-[#0755B8]">Careers</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101828]">
              Engineering Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#667085]">
              <li><Link href="/services/product-development" className="hover:text-[#0755B8]">Product Development</Link></li>
              <li><Link href="/services/software-development" className="hover:text-[#0755B8]">Custom Software Development</Link></li>
              <li><Link href="/services/web-development" className="hover:text-[#0755B8]">Web Application Development</Link></li>
              <li><Link href="/services/mobile-app-development" className="hover:text-[#0755B8]">Mobile App Development</Link></li>
              <li><Link href="/services/ai-ml-development" className="hover:text-[#0755B8]">AI & Machine Learning</Link></li>
              <li><Link href="/services/cloud-devops" className="hover:text-[#0755B8]">Cloud & DevOps</Link></li>
            </ul>
          </div>

          {/* Industries & CTA */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#101828]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#667085]">
              <li><Link href="/industries" className="hover:text-[#0755B8]">Industries We Serve</Link></li>
              <li><Link href="/technologies" className="hover:text-[#0755B8]">Technology Stack</Link></li>
              <li><Link href="/contact" className="hover:text-[#0755B8]">Contact Us</Link></li>
            </ul>

            <div className="mt-5 rounded-xl border border-[#D4E6FA] bg-white p-4">
              <p className="text-xs font-semibold text-[#101828]">
                Have a product or engineering initiative?
              </p>
              <Link
                href="/contact"
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#0755B8] hover:text-[#073B83]"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5EDF5] pt-6 text-xs text-[#667085] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {companyConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#0755B8]">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-[#0755B8]">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#0755B8]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
