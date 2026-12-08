
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  ExternalLink,
} from "lucide-react";
import { projects } from "@/data/projects";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export const metadata: Metadata = {
  title: "Selected Work | SahilDoesCode",
  description:
    "Explore selected web development projects by SahilDoesCode, featuring healthcare websites, business platforms, and modern frontend interfaces.",

  alternates: {
    canonical: "/work",
  },

  openGraph: {
    title: "Selected Work | SahilDoesCode",
    description:
      "Explore selected web development projects by SahilDoesCode, featuring healthcare websites, business platforms, and modern frontend interfaces.",
    url: "/work",
    type: "website",
  },
};

const projectImages: Record<string, string> = {
  "human-medical-labs": "/projects/human-medical-lab.webp",
  "umbrella-erp": "/projects/umbrella-erp.webp",
  "my-radiant-project": "/projects/my-radiant-project.webp",
};

const projectImageAlts: Record<string, string> = {
  "human-medical-labs":
    "Visual asset from the Human Medical Labs website project",
  "umbrella-erp":
    "Visual asset from the Umbrella ERP website project",
  "my-radiant-project":
    "Visual asset from the MyRadiantProject interface concept",
};

export default function WorkPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="hero-reveal relative mx-auto max-w-7xl px-6 pb-20 pt-24 sm:px-10 lg:px-12 lg:pb-28 lg:pt-40">
          <p className="mb-6 font-mono text-sm tracking-[0.2em] text-cyan-400">
            PORTFOLIO / SELECTED WORK
          </p>

          <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Selected work.
            <span className="block text-slate-500">
              Thoughtfully built.
            </span>
          </h1>

          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              A collection of web development projects exploring modern
              interfaces, structured applications, and thoughtful digital
              experiences.
            </p>

            <Link
              href="#projects"
              className="inline-flex shrink-0 items-center gap-3 text-sm font-medium text-slate-200 transition-colors hover:text-cyan-400"
            >
              Explore projects
              <ArrowDown size={17} />
            </Link>
          </div>

          {/* Project summary */}
          <div className="mt-16 grid grid-cols-3 gap-5 border-t border-white/10 pt-8 sm:max-w-xl">
            <div>
              <p className="font-heading text-3xl font-semibold text-slate-100">
                03
              </p>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Featured projects
              </p>
            </div>

            <div>
              <p className="font-heading text-3xl font-semibold text-slate-100">
                Web
              </p>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Development focus
              </p>
            </div>

            <div>
              <p className="font-heading text-3xl font-semibold text-slate-100">
                01
              </p>
              <p className="mt-2 text-xs text-slate-500 sm:text-sm">
                Engineering mindset
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 sm:px-10 lg:px-12 lg:py-32"
      >
        <ScrollReveal className="mb-14 max-w-2xl">
          <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
            THE PROJECT COLLECTION / 02
          </p>

          <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
            A closer look at the work.
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            Each project represents a different development context,
            technical direction, and set of interface challenges.
          </p>
        </ScrollReveal>

        <div className="space-y-20">
          {projects.map((project, index) => {
            const image = projectImages[project.slug];
            const imageAlt = projectImageAlts[project.slug];

            return (
              <ScrollReveal
              key={project.slug}
              delay={index * 140}
              >
                <article
                  className="group grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14"
                >
                  {/* Image */}
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.title} case study`}
                    className={`relative block aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#101a30] transition-colors group-hover:border-cyan-400/30 ${
                      index === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    {image && (
                      <Image
                        src={image}
                        alt={imageAlt ?? `Visual for ${project.title}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 650px"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1b]/60 via-transparent to-transparent" />

                    <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-[#080d1b]/70 px-4 py-2 font-mono text-xs text-cyan-300 backdrop-blur-md">
                      PROJECT / {project.number}
                    </span>

                    <span className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#080d1b]/70 text-white backdrop-blur-md transition-colors group-hover:border-cyan-400 group-hover:bg-blue-600">
                      <ArrowUpRight size={20} />
                    </span>
                  </Link>

                  {/* Details */}
                  <div className={index === 1 ? "lg:order-1" : ""}>
                    <p className="font-mono text-xs tracking-[0.16em] text-cyan-400">
                      {project.category}
                    </p>

                    <h3 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-400">
                      {project.shortDescription}
                    </p>

                    <div className="mt-7">
                      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Technologies
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 6).map((technology) => (
                          <span
                            key={technology}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-9 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
                      >
                        View case study
                        <ArrowUpRight size={16} />
                      </Link>

                      <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                        <Code2 size={15} />
                        {project.role}
                      </span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-white/10 bg-white/[0.02]">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
              HAVE A PROJECT IN MIND?
            </p>

            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Let&apos;s create something meaningful.
            </h2>

            <p className="mt-5 leading-8 text-slate-400">
              Have an idea or a project that needs a thoughtful development
              approach? Let&apos;s talk about it.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-cyan-400/10"
          >
            Discuss a project
            <ExternalLink size={16} />
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
