
import {
  Search,
  PencilRuler,
  Code2,
  ShieldCheck,
  Rocket,
  ArrowUpRight,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const processSteps = [
  {
    number: "01",
    title: "Discover & Understand",
    description:
      "Understand the goals, audience, requirements, and challenges before deciding how to build.",
    icon: Search,
  },
  {
    number: "02",
    title: "Plan & Design",
    description:
      "Define the structure, user experience, visual direction, and technical approach.",
    icon: PencilRuler,
  },
  {
    number: "03",
    title: "Build & Develop",
    description:
      "Turn the plan into a responsive, maintainable experience using modern web technologies.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test & Refine",
    description:
      "Review functionality, responsiveness, accessibility, and details to improve quality.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Launch & Improve",
    description:
      "Prepare for deployment, gather feedback, and identify opportunities for future improvements.",
    icon: Rocket,
  },
];

export function DevelopmentApproach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden border-t border-white/5 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mb-16">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                <span className="h-px w-6 bg-cyan-400" />
                How I Work
              </span>

              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                From the first idea
                <br />
                <span className="text-slate-400">to the final experience.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-slate-400 sm:text-base">
              A thoughtful development process helps turn ideas into digital
              experiences that are useful, reliable, and built with purpose.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <ScrollReveal
                key={step.number}
                delay={index * 120}
              >
                <article className="group relative rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30 hover:bg-blue-500/[0.04]">
                  <div className="mb-9 flex items-center justify-between">
                    <span className="font-mono text-sm text-cyan-400">
                      / {step.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-400 transition-colors duration-300 group-hover:bg-blue-500/20">
                      <Icon size={20} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="mb-3 text-lg font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>

                  {index !== processSteps.length - 1 && (
                    <div className="pointer-events-none absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-slate-400 lg:block">
                      <ArrowUpRight size={18} />
                    </div>
                  )}
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
