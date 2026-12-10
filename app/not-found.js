import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-[#F5F9FF] py-24 lg:py-32">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <span className="inline-flex rounded-full border border-[#D4E6FA] bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#0755B8]">
          404 &bull; Page Not Found
        </span>
        <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-[#101828] sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-base text-[#667085]">
          The page you are looking for may have moved or is not publicly
          available. Explore our products, services, or return to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0755B8] px-5 py-3 text-sm font-semibold text-white hover:bg-[#073B83]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D0DFEF] bg-white px-5 py-3 text-sm font-semibold text-[#073B83] hover:border-[#0755B8]"
          >
            <span>Contact Us</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
