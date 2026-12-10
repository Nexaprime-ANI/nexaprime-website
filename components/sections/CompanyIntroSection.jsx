import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, Cpu, Workflow } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";

export default function CompanyIntroSection() {
  const pillars = [
    {
      icon: Compass,
      title: "Product-Focused Mindset",
      text: "We design software around real user journeys, usability, and long-term business value.",
    },
    {
      icon: Cpu,
      title: "Modern Engineering",
      text: "Built with Next.js, React Native, Node.js, Python, AI workflows, and resilient cloud foundations.",
    },
    {
      icon: Workflow,
      title: "End-to-End Ownership",
      text: "From discovery and UI/UX prototyping to deployment, QA, and continuous improvement.",
    },
  ];

  return (
    <section className="bg-[#F5F9FF] py-20 lg:py-24 border-b border-[#E5EDF5]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <Reveal className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E6FA] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0755B8]">
              Who We Are
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
              Engineering Innovation.{" "}
              <span className="text-[#0755B8]">Creating Real-World Impact.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#667085] sm:text-lg">
              NexaPrime is a technology-driven product company focused on building
              meaningful digital experiences and intelligent software solutions.
              By combining engineering expertise, product thinking, and continuous
              innovation, we transform complex business requirements into scalable
              technology solutions.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#667085]">
              Headquartered in Kolhapur, Maharashtra, India, we develop our own
              software platforms while partnering with ambitious businesses to
              build custom web, mobile, and AI-enabled products.
            </p>

            <ul className="mt-6 space-y-2.5">
              {[
                "Product-based technology company building original platforms",
                "Structured software engineering and full-lifecycle delivery",
                "Practical AI automation and modern cloud-ready architecture",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-[#101828]">
                  <CheckCircle2 className="h-4 w-4 text-[#1677E8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0755B8] hover:text-[#073B83] transition-colors"
              >
                <span>Discover Our Story &amp; Philosophy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Right Visual Cards */}
          <Reveal delay={0.12} direction="left" className="lg:col-span-6">
            <div className="space-y-4">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 rounded-xl border border-[#DCE8F5] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#1677E8]/50 hover:shadow-md"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#EAF5FF] text-[#0755B8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#20B8E8]">
                          0{index + 1}
                        </span>
                        <h3 className="text-base font-bold text-[#101828]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#667085]">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
