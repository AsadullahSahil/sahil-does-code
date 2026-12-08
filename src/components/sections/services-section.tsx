
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  GraduationCap,
  Layers3,
  MonitorSmartphone,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const services = [
  {
    number: "01",
    title: "Website Development",
    description:
      "Modern, responsive websites designed to establish your online presence and help your business connect with its audience.",
    icon: MonitorSmartphone,
    features: [
      "Business websites",
      "Responsive layouts",
      "Modern user experiences",
    ],
  },
  {
    number: "02",
    title: "Frontend Development",
    description:
      "Interactive and accessible user interfaces built with modern frontend technologies and reusable components.",
    icon: Code2,
    features: [
      "React development",
      "Next.js applications",
      "Responsive interfaces",
    ],
  },
  {
    number: "03",
    title: "Full-Stack Web Development",
    description:
      "Complete web application development, bringing together frontend experiences, application logic, and data management.",
    icon: Layers3,
    features: [
      "Web applications",
      "API integration",
      "Application architecture",
    ],
  },
  {
    number: "04",
    title: "Website Redesign",
    description:
      "Improve an existing website with a more modern visual direction, better usability, and responsive layouts.",
    icon: RefreshCw,
    features: [
      "Visual improvements",
      "User experience updates",
      "Responsive redesign",
    ],
  },
  {
    number: "05",
    title: "HTML/CSS Training",
    description:
      "Practical web development instruction that helps beginners understand the foundations of building websites.",
    icon: GraduationCap,
    features: [
      "HTML fundamentals",
      "CSS and layouts",
      "Practical exercises",
    ],
  },
];

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section introduction */}
        <ScrollReveal className="mb-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                What I Offer
              </p>

              <h2
                id="services-heading"
                className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              >
                Turning ideas into{" "}
                <span className="text-accent">digital solutions.</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-8 text-muted">
                From business websites to complete web applications, I help
                turn ideas and requirements into thoughtful digital experiences.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
            >
              Discuss your project
              <ArrowUpRight
                size={18}
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </ScrollReveal>

        {/* Services grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <ScrollReveal
              key={service.number}
              delay={index * 100}
              className={index < 2 ? "lg:col-span-3" : "lg:col-span-2"}
              >
                <article
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl hover:shadow-black/20"
                >
                  {/* Subtle decorative detail */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-brand/10 blur-3xl transition-opacity duration-300 group-hover:bg-accent/10"
                  />

                  <div className="relative">
                    <div className="mb-8 flex items-center justify-between">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-accent/20 bg-accent/10">
                        <Icon size={23} className="text-accent" />
                      </div>

                      <span className="font-mono text-sm text-muted">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {service.title}
                    </h3>

                    <p className="mt-3 min-h-20 text-sm leading-7 text-muted">
                      {service.description}
                    </p>

                    <div className="mt-6 border-t border-white/10 pt-5">
                      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted">
                        What&apos;s included
                      </p>

                      <ul className="space-y-3">
                        {service.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-center gap-3 text-sm text-foreground/80"
                          >
                            <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href="/contact"
                      className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-accent"
                      aria-label={`Discuss ${service.title}`}
                    >
                      Discuss this service
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Closing statement */}
          <ScrollReveal className="mt-10 ">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-white/10 bg-surface/60 p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/10">
                  <Workflow size={21} className="text-accent" />
                </div>

                <div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    Have a project in mind?
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted">
                    Let&apos;s discuss your requirements and explore how I can help.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                Start a Conversation
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </ScrollReveal>
      </div>
    </section>
  );
}
