
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  UserRound,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { projects } from "@/data/projects";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

type ProjectCaseStudyProps = {
  project: Project;
};

const projectVisuals: Record<
  string,
  { src: string; alt: string }
> = {
  "human-medical-labs": {
    src: "/projects/human-medical-lab.webp",
    alt: "Human Medical Labs project preview",
  },
  "umbrella-erp": {
    src: "/projects/umbrella-erp.webp",
    alt: "Umbrella ERP project preview",
  },
  "my-radiant-project": {
    src: "/projects/my-radiant-project.webp",
    alt: "MyRadiantProject interface preview",
  },
};

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  const currentIndex = projects.findIndex(
    (item) => item.slug === project.slug
  );

  const nextProject =
    projects[(currentIndex + 1) % projects.length];

  const visual = projectVisuals[project.slug];

  return (
    <main className="overflow-hidden">
      {/* Project hero */}
      <section className="relative border-b border-white/5 pb-16 pt-24 sm:pb-20 sm:pt-32">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="pointer-events-none absolute -left-40 top-60 h-80 w-80 rounded-full bg-cyan-500/[0.06] blur-[120px]" />

        <div className="hero-reveal relative mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/work"
            className="mb-14 inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-cyan-400"
          >
            <ArrowLeft size={16} />
            Back to all projects
          </Link>

          <div className="max-w-4xl">
            <span className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              <span className="h-px w-6 bg-cyan-400" />
              {project.category}
            </span>

            <p className="mb-4 font-mono text-sm text-slate-500">
              PROJECT / {project.number}
            </p>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              {project.title}
              <span className="text-cyan-400">.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
              {project.shortDescription}
            </p>
          </div>

          {/* Project information */}
          <div className="mt-14 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500">
                Project type
              </span>
              <p className="mt-3 text-sm font-medium text-white">
                {project.category}
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500">
                My role
              </span>
              <p className="mt-3 text-sm font-medium text-white">
                {project.role}
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-slate-500">
                Focus
              </span>
              <p className="mt-3 text-sm font-medium text-white">
                Frontend implementation
              </p>
            </div>
          </div>

          {/* Main project visual */}
          {visual && (
            <ScrollReveal className="mt-16">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101A30] shadow-2xl shadow-black/30 sm:rounded-3xl">
                <div className="flex h-12 items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 sm:px-6">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
                  </div>

                  <span className="font-mono text-[10px] tracking-wide text-slate-500 sm:text-xs">
                    {project.slug}.project-preview
                  </span>

                  <Code2 size={16} className="text-slate-500" />
                </div>

                <div className="relative aspect-[16/10] w-full bg-[#0B1222] sm:aspect-[16/9]">
                  <Image
                    src={visual.src}
                    alt={visual.alt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-slate-500">
                Project interface preview
              </p>
            </ScrollReveal>
          )}
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 sm:py-28">
        <ScrollReveal className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              01 / Overview
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Understanding the project.
            </h2>
          </div>

          <div>
            <p className="text-base leading-8 text-slate-400 sm:text-lg">
              {project.overview}
            </p>

            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
              <UserRound
                className="mt-1 shrink-0 text-cyan-400"
                size={20}
              />

              <div>
                <p className="font-semibold text-white">
                  My contribution
                </p>
                <p className="mt-2 text-sm leading-7 text-slate-400">
                  {project.contribution}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Features */}
      <section className="border-y border-white/5 bg-white/[0.015] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              02 / Implementation
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What went into the experience.
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              A closer look at the main interface areas and implementation
              highlights included in this project.
            </p>
          </ScrollReveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {project.features.map((feature, index) => (
              <ScrollReveal
                key={feature}
                delay={index * 100}
              >
                <div className="group flex gap-5 rounded-2xl border border-white/[0.07] bg-[#101A30]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-[#101A30]">
                  <span className="font-mono text-sm text-cyan-400">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm leading-7 text-slate-300">
                    {feature}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical highlights */}
      <section className="py-24 sm:py-28">
        <ScrollReveal className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
              03 / Engineering
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built with structure and purpose.
            </h2>

            <div className="mt-10 space-y-6">
              {project.highlights.map((highlight) => (
                <div key={highlight} className="flex gap-3">
                  <Check
                    size={18}
                    className="mt-1 shrink-0 text-cyan-400"
                  />
                  <p className="text-sm leading-7 text-slate-400">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#101A30]/70 p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Code2 size={21} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  Technology stack
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Tools used in this project
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-300 transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-sm font-medium text-cyan-400">
                <Layers3 size={17} />
                Development context
              </div>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                {project.context}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Next project */}
      <section className="border-t border-white/5 py-20">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Continue exploring
            </p>

            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              Next project: {nextProject.title}
            </h2>
          </div>

          <Link
            href={`/work/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 self-start rounded-xl border border-white/10 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-cyan-400/30 hover:text-cyan-400 sm:self-auto"
          >
            Explore project
            <ArrowUpRight
              size={18}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </ScrollReveal>
      </section>
    </main>
  );
}
