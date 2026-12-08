
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Code2,
  GraduationCap,
  Layers3,
  MonitorSmartphone,
  RefreshCw,
  Workflow,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export const metadata: Metadata = {
  title: "Services | SahilDoesCode",
  description:
    "Explore web development, frontend engineering, full-stack development, website redesign, and HTML/CSS training services by SahilDoesCode.",

  alternates: {
    canonical: "/services",
  },

  openGraph: {
    title: "Services | SahilDoesCode",
    description:
      "Explore web development, frontend engineering, full-stack development, website redesign, and HTML/CSS training services by SahilDoesCode.",
    url: "/services",
    type: "website",
  },
};

const services = [
  {
    number: "01",
    icon: MonitorSmartphone,
    title: "Website Development",
    description:
      "Modern, responsive websites designed to present your business professionally and create a strong experience for your visitors.",
    includes: [
      "Business and company websites",
      "Professional landing pages",
      "Responsive layouts",
      "Modern user interfaces",
      "Performance-conscious development",
    ],
    outcome:
      "A professional online presence that communicates your brand and helps visitors understand your business.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Frontend Development",
    description:
      "Interactive and responsive user interfaces built with modern frontend technologies and a focus on usability and maintainability.",
    includes: [
      "React interface development",
      "Next.js applications",
      "Reusable UI components",
      "Responsive implementation",
      "Interactive user experiences",
    ],
    outcome:
      "A polished frontend experience that works consistently across different screen sizes.",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Full-Stack Web Development",
    description:
      "Web application development that connects the user interface with application logic, data, and backend functionality.",
    includes: [
      "Frontend and backend integration",
      "Application architecture",
      "Database-driven features",
      "API integration",
      "Authentication and application workflows",
    ],
    outcome:
      "A connected web application designed around your project requirements.",
  },
  {
    number: "04",
    icon: RefreshCw,
    title: "Website Redesign",
    description:
      "Improve an existing website with a more modern visual direction, clearer structure, better usability, and responsive layouts.",
    includes: [
      "Visual and layout improvements",
      "Responsive redesign",
      "UI consistency",
      "Navigation improvements",
      "Frontend refinement",
    ],
    outcome:
      "A more modern and consistent website experience that better represents your business.",
  },
  {
    number: "05",
    icon: GraduationCap,
    title: "HTML/CSS Training",
    description:
      "Practical guidance in the foundations of web development, helping learners understand how websites are structured and styled.",
    includes: [
      "HTML fundamentals",
      "CSS fundamentals",
      "Page structure and layouts",
      "Responsive design concepts",
      "Practical exercises",
    ],
    outcome:
      "A stronger understanding of the building blocks behind modern websites.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We discuss your goals, requirements, audience, and the problem your project needs to solve.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We establish the project scope, structure, technical direction, and design approach.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "The project is built with attention to responsive design, code quality, and functionality.",
  },
  {
    number: "04",
    title: "Review",
    description:
      "We review the result, refine details, and check that the agreed requirements are addressed.",
  },
];

export default function ServicesPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="hero-reveal relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-12 lg:pb-28 lg:pt-40">
          <p className="mb-6 font-mono text-sm tracking-[0.2em] text-cyan-400">
            SERVICES / 01
          </p>

          <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Digital solutions.
            <span className="block text-slate-500">
              Thoughtfully developed.
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              From professional business websites to interactive web
              applications, I help turn ideas and requirements into modern
              digital experiences.
            </p>

            <Link
              href="#services"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-cyan-400"
            >
              Explore services
              <ArrowDown size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services list */}
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <ScrollReveal className="mb-16 max-w-2xl">
          <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
            WHAT I OFFER / 02
          </p>

          <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Services built around your needs.
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Every project is different. These services provide a starting
            point for finding the right approach to your goals.
          </p>
        </ScrollReveal>

        <div className="space-y-5">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <ScrollReveal key={service.number} delay={index * 120}>
                <article
                  className="group grid gap-8 rounded-2xl border border-white/10 bg-[#101a30]/40 p-7 transition-all duration-300 hover:border-blue-500/40 sm:p-9 lg:grid-cols-[0.85fr_1.15fr] lg:p-11"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-cyan-400">
                        {service.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-400 transition-colors group-hover:border-cyan-400/30 group-hover:bg-cyan-400/10">
                        <Icon size={23} strokeWidth={1.7} />
                      </div>
                    </div>

                    <h3 className="mt-8 max-w-md font-heading text-2xl font-semibold tracking-tight text-slate-100 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-md leading-7 text-slate-400">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-col justify-between gap-8">
                    <div>
                      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">
                        What this can include
                      </p>

                      <ul className="grid gap-3 sm:grid-cols-2">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-400">
                        The goal
                      </p>
                      <p className="text-sm leading-7 text-slate-300">
                        {service.outcome}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <ScrollReveal className="max-w-2xl">
            <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
              HOW WE WORK / 03
            </p>

            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              A clear process. A thoughtful result.
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              A structured process keeps communication clear and helps
              ensure that development stays aligned with the project goals.
            </p>
          </ScrollReveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <ScrollReveal key={step.number} delay={index * 100}>
                <div className="relative">
                  <span className="font-mono text-sm text-cyan-400">
                    {step.number}
                  </span>

                  <div className="mb-5 mt-5 h-px w-full bg-gradient-to-r from-cyan-400/60 to-white/10" />

                  <h3 className="text-xl font-semibold text-slate-100">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <ScrollReveal className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#14264a] to-[#0c1428] p-8 sm:p-12 lg:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative max-w-2xl">
            <div className="flex items-center gap-3 text-sm text-cyan-300">
              <Workflow size={18} />
              <span className="font-mono tracking-wider">
                START A PROJECT
              </span>
            </div>

            <h2 className="mt-6 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              Let’s discuss what you want to build.
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Have a project, a business idea, or a website that needs
              improvement? Tell me about it and let’s explore the next steps.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Discuss your project
              <ArrowRight size={17} />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
