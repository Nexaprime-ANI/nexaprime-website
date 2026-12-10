import { Reveal } from "@/components/animations/MotionPrimitives";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className = "",
}) {
  const isCenter = align === "center";

  return (
    <Reveal
      className={`${isCenter ? "mx-auto text-center max-w-3xl" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-[#EAF5FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#20B8E8]" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3.5 text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl lg:text-[40px] lg:leading-[1.15]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#667085] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
