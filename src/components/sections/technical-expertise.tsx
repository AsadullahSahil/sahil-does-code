
import {
  Braces,
  Code2,
  Component,
  FileCode2,
  Layers3,
  Palette,
  PanelsTopLeft,
  Workflow,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const technologyGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building the structure and functionality of modern web experiences.",
    icon: Code2,
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
    ],
  },
  {
    number: "02",
    title: "Styling & UI",
    description: "Creating responsive interfaces with consistent visual systems.",
    icon: Palette,
    technologies: [
      "Tailwind CSS",
      "Responsive Design",
      "CSS Animations",
      "UI Implementation",
    ],
  },
  {
    number: "03",
    title: "Development Workflow",
    description: "Writing maintainable code and organizing development work.",
    icon: Workflow,
    technologies: [
      "Git",
      "GitHub",
      "Reusable Components",
      "Component-Based Architecture",
    ],
  },
];

const principles = [
  {
    icon: PanelsTopLeft,
    title: "Responsive by design",
    description: "Interfaces designed to work across different screen sizes.",
  },
  {
    icon: Component,
    title: "Reusable components",
    description: "Organized UI components that are easier to maintain.",
  },
  {
    icon: FileCode2,
    title: "Clean code practices",
    description: "Readable structure, clear naming, and consistent conventions.",
  },
  {
    icon: Layers3,
    title: "Continuous improvement",
    description: "Thoughtful iteration, testing, and refinement.",
  },
];

export function TechnicalExpertise() {
  return (
    <section
      id="expertise"
      aria-labelledby="expertise-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section introduction */}
        <ScrollReveal className="mb-14 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Technical Expertise
          </p>

          <h2
            id="expertise-heading"
            className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            The tools behind{" "}
            <span className="text-accent">the work.</span>
          </h2>

          <p className="mt-5 text-base leading-8 text-muted">
            Technologies and development practices I use to build modern,
            responsive, and maintainable web experiences.
          </p>
        </ScrollReveal>

        {/* Technology groups */}
        <div className="grid gap-6 lg:grid-cols-3">
          {technologyGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <ScrollReveal
              key={group.number}
              delay={index * 120}
              >
                <article
                  className="rounded-2xl border border-white/10 bg-surface p-6 transition-colors duration-300 hover:border-accent/30 sm:p-7"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <div className="flex size-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/5">
                      <Icon size={23} className="text-accent" />
                    </div>

                    <span className="font-mono text-xs text-muted">
                      {group.number}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-semibold text-foreground">
                    {group.title}
                  </h3>

                  <p className="mt-3 min-h-14 text-sm leading-7 text-muted">
                    {group.description}
                  </p>

                  <div className="my-6 border-t border-white/10" />

                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-background/60 px-3 py-2 text-xs font-medium text-foreground/80 transition-colors hover:border-accent/30 hover:text-accent"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Development principles */}
        <div className="mt-20">
          <ScrollReveal className="mb-9 ">
            <div className="flex items-center gap-3">
              <Braces size={21} className="text-accent" />
              <h3 className="font-heading text-xl font-semibold text-foreground">
                How I approach development
              </h3>
            </div>
          </ScrollReveal>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <ScrollReveal
                key={principle.title}
                delay={index * 100}
                >
                  <div className="flex gap-4">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand/10">
                      <Icon size={19} className="text-accent" />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {principle.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-muted">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
