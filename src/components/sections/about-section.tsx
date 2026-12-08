
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Lightbulb,
  Target,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const principles = [
  {
    icon: Target,
    title: "Purposeful Development",
    description:
      "Every project should solve a real problem and serve a clear purpose.",
  },
  {
    icon: Code2,
    title: "Thoughtful Engineering",
    description:
      "Clean architecture, reusable components, and maintainable code matter.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Improvement",
    description:
      "Technology evolves, and good development means staying curious and adaptable.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Sharing",
    description:
      "Teaching and explaining technical concepts helps make web development more accessible.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Background atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 size-96 rounded-full bg-brand/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* About introduction */}
          <ScrollReveal>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                A Little About Me
              </p>

              <h2
                id="about-heading"
                className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                The person behind{" "}
                <span className="text-accent">the code.</span>
              </h2>

              <div className="mt-8 space-y-5 text-base leading-8 text-muted">
                <p>
                  I&pos;m a Full-Stack Developer and Web Development Instructor
                  passionate about building thoughtful digital experiences
                  and sharing knowledge through practical teaching.
                </p>

                <p>
                  My background includes working on web development projects
                  and teaching foundational web technologies. These experiences
                  have shaped the way I approach both software development
                  and technical communication.
                </p>

                <p>
                  I enjoy bringing ideas to life through clean interfaces,
                  well-structured code, and solutions designed around real
                  user and business needs.
                </p>
              </div>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                >
                  More About Me
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Professional principles */}
          <div>
            <ScrollReveal className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                My Development Philosophy
              </p>

              <h3 className="mt-3 font-heading text-2xl font-semibold text-foreground sm:text-3xl">
                How I think about building for the web.
              </h3>
            </ScrollReveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {principles.map((principle, index) => {
                const Icon = principle.icon;

                return (
                  <ScrollReveal
                  key={principle.title}
                  delay={index * 120}
                  >
                    <article
                      className="group rounded-2xl border border-white/10 bg-surface/80 p-6 transition-all duration-300 hover:border-accent/30 hover:bg-surface"
                    >
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex size-11 items-center justify-center rounded-xl border border-accent/20 bg-accent/10 transition-transform duration-300 group-hover:scale-105">
                          <Icon size={21} className="text-accent" />
                        </div>

                        <span className="font-mono text-xs text-muted">
                          0{index + 1}
                        </span>
                      </div>

                      <h4 className="font-heading text-base font-semibold text-foreground">
                        {principle.title}
                      </h4>

                      <p className="mt-3 text-sm leading-7 text-muted">
                        {principle.description}
                      </p>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* Professional identity statement */}
        <ScrollReveal className="mt-20">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface">
            <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center lg:p-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                  My Perspective
                </p>

                <p className="mt-5 font-heading text-2xl font-semibold leading-relaxed text-foreground sm:text-3xl">
                  &quot;Good technology should feel{" "}
                  <span className="text-accent">thoughtful, useful,</span>{" "}
                  and effortless to experience.&quot;
                </p>
              </div>

              <div className="flex size-20 items-center justify-center rounded-2xl border border-accent/20 bg-accent/5">
                <Code2 size={38} strokeWidth={1.3} className="text-accent" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
