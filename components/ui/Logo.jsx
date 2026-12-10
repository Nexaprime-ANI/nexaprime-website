import Image from "next/image";
import Link from "next/link";

export default function Logo({ className = "", variant = "horizontal" }) {
  if (variant === "stacked") {
    return (
      <Link
        href="/"
        className={`inline-block group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677E8] rounded-md ${className}`}
        aria-label="NexaPrime Pvt. Ltd. Home"
      >
        <Image
          src="/logo/nexaprime-logo.png"
          alt="NexaPrime Pvt. Ltd. Official Logo"
          width={185}
          height={122}
          className="h-auto w-[160px] object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          priority
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1677E8] rounded-md ${className}`}
      aria-label="NexaPrime Pvt. Ltd. Home"
    >
      <Image
        src="/logo/nexaprime-mark.png"
        alt="NexaPrime Geometric N Mark"
        width={40}
        height={38}
        className="h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        priority
      />
      <div className="flex flex-col leading-none">
        <span className="font-heading text-[19px] font-extrabold tracking-[0.04em] text-[#0F172A]">
          NEXA PRIME
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.26em] text-[#475569]">
          <span className="h-[1px] w-3 bg-[#475569]" />
          PVT LTD
          <span className="h-[1px] w-3 bg-[#475569]" />
        </span>
      </div>
    </Link>
  );
}
