
import Link from "next/link";
import {
  ArrowUpRight,
  Braces,
  Code2,
  Layers3,
  Sparkles,
  Terminal,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const codeLines = [
  { number: "01", content: "const developer = {" },
  { number: "02", content: '  name: "Sahil",' },
  { number: "03", content: '  focus: "Full-Stack Development",' },
  { number: "04", content: '  passion: "Building for the web",' },
  { number: "05", content: "};" },
];

const expertise = [
  { icon: Code2, label: "Frontend Development" },
  { icon: Layers3, label: "Full-Stack Solutions" },
  { icon: Terminal, label: "Web Development Training" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden"
    >
      {/* Subtle animated background atmosphere */}
      <div
        aria-hidden="true"
        className="hero-orb-drift pointer-events-none absolute -right-40 -top-40 -z-10 size-[30rem] rounded-full bg-brand/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="hero-orb-drift hero-orb-delay pointer-events-none absolute -bottom-48 -left-40 -z-10 size-[28rem] rounded-full bg-accent/5 blur-[120px]"
      />

      <div className="mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-24">
        {/* Hero content */}
        <div className="max-w-2xl">
          <div className="hero-reveal mb-7 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-2">
            <Sparkles size={15} className="text-accent" />
            <span className="text-xs font-semibold tracking-[0.12em] text-accent">
              FULL-STACK DEVELOPER & WEB DEVELOPMENT INSTRUCTOR
            </span>
          </div>

          <h1
            id="hero-heading"
            className="hero-reveal hero-delay-1 font-heading text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Building digital experiences that{" "}
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">
              move businesses forward.
            </span>
          </h1>

          <p className="hero-reveal hero-delay-2 mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            I design and develop modern websites and web applications that
            combine thoughtful user experiences with reliable engineering.
          </p>

          {/* Calls to action */}
          <ScrollReveal mobileOnly className="hero-cta-desktop mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/work"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-500"
            >
              Explore My Work
              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-200 hover:border-accent/50 hover:bg-white/5"
            >
              Let&apos;s Work Together
              <ArrowUpRight size={17} />
            </Link>
          </ScrollReveal>

          {/* Expertise */}
          <ScrollReveal delay={150} className="mt-14 border-t border-white/10 pt-7">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              What I focus on
            </p>

            <div className="flex flex-wrap gap-x-7 gap-y-4">
              {expertise.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-2 text-sm text-muted"
                >
                  <Icon size={17} className="shrink-0 text-accent" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Developer visual */}
        <div className="hero-reveal-left relative mx-auto w-full max-w-xl lg:ml-auto">
          <div
            aria-hidden="true"
            className="hero-orb-drift absolute inset-8 rounded-full bg-brand/15 blur-[90px]"
          />

          <div className="hero-card-float relative overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-2xl shadow-black/30">
            {/* Window header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-red-400/80" />
                <span className="size-2.5 rounded-full bg-yellow-400/80" />
                <span className="size-2.5 rounded-full bg-green-400/80" />
              </div>

              <div className="flex items-center gap-2 text-xs text-muted">
                <Code2 size={14} />
                <span>developer.ts</span>
              </div>

              <div className="size-5" />
            </div>

            {/* Code editor */}
            <div className="px-5 py-8 sm:px-8 sm:py-10">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                  <Braces size={23} className="text-accent" />
                </div>

                <div>
                  <p className="font-heading text-base font-semibold text-foreground">
                    Building with purpose.
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Ideas transformed into digital products.
                  </p>
                </div>
              </div>

              <div className="space-y-4 overflow-x-auto font-mono text-xs sm:text-sm">
                {codeLines.map((line) => (
                  <div key={line.number} className="flex min-w-max gap-6">
                    <span className="select-none text-slate-400">
                      {line.number}
                    </span>
                    <span
                      className={
                        line.content.includes("const") ||
                        line.content === "};"
                          ? "text-accent"
                          : "text-foreground/80"
                      }
                    >
                      {line.content}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="size-2 rounded-full bg-accent" />
                  Thoughtful design
                </div>
                <span className="text-xs text-muted">
                  Reliable engineering
                </span>
              </div>
            </div>
          </div>

          {/* Floating technology label */}
          <div className="hero-label-float absolute -bottom-8 -left-3 flex items-center gap-3 rounded-xl border border-white/10 bg-surface-elevated px-4 py-3 shadow-xl sm:-left-8">
            <div className="flex size-9 items-center justify-center rounded-lg bg-brand/15">
              <Terminal size={19} className="text-accent" />
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">
                Design. Develop. Deliver.
              </p>
              <p className="mt-1 text-[11px] text-muted">
                Modern web development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
