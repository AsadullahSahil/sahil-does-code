
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const featuredProjects = [
  {
    number: "01",
    title: "Human Medical Labs",
    category: "Healthcare Website",
    description:
      "A modern healthcare website presenting laboratory services, organizational information, and appointment-related experiences.",
    image: "/projects/human-medical-lab.webp",
    imageAlt: "Laboratory environment from the Human Medical Labs project",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "/work/human-medical-labs",
    imageStyle: "object-cover",
  },
  {
    number: "02",
    title: "Umbrella ERP",
    category: "Business & ERP Website",
    description:
      "A business-focused digital experience featuring consulting services, company information, and structured content sections.",
    image: "/projects/umbrella-erp.webp",
    imageAlt: "ERP technology visual from the Umbrella ERP project",
    technologies: ["Next.js", "React", "TypeScript", "GSAP"],
    href: "/work/umbrella-erp",
    imageStyle: "object-cover",
  },
  {
    number: "03",
    title: "MyRadiant Project",
    category: "SaaS Interface Concept",
    description:
      "A frontend interface concept exploring dashboard layouts, reusable components, and interactive product experiences.",
    image: "/projects/my-radiant-project.webp",
    imageAlt: "Map graphic used in the MyRadiantProject interface",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "/work/my-radiant-project",
    imageStyle: "object-contain p-10 sm:p-14",
  },
];

export function SelectedWork() {
  return (
    <section
      id="work"
      className="relative border-y border-white/10 bg-white/[0.015]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        {/* Section heading */}
        <ScrollReveal className="mb-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
                SELECTED WORK / 02
              </p>

              <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl lg:text-5xl">
                Projects built with purpose.
              </h2>

              <p className="mt-5 max-w-xl leading-8 text-slate-400">
                A selection of development projects demonstrating my work
                across modern websites, frontend engineering, and digital
                interfaces.
              </p>
            </div>

            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-slate-200 transition-colors hover:text-cyan-400"
            >
              Explore all projects
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </ScrollReveal>

        {/* Project cards */}
        <div className="grid gap-7 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <ScrollReveal
              key={project.number}
              delay={index * 150}
              className={index === 0 ? "lg:col-span-2" : ""}
            >
              <article
              className="group min-w-0"
              >
                <Link href={project.href} className="block">
                  {/* Project visual */}
                  <div
                    className={`relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#101a30] transition-colors duration-300 group-hover:border-cyan-400/30 ${
                      index === 0
                        ? "aspect-[16/8] sm:aspect-[16/7]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-400/5" />

                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes={
                        index === 0
                            ? "(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(100vw - 5rem), (max-width: 1279px) calc(100vw - 6rem), 1184px"
                            : "(max-width: 639px) calc(100vw - 3rem), (max-width: 1023px) calc(100vw - 5rem), (max-width: 1279px) calc((100vw - 7.75rem) / 2), 578px"
                        }
                        className={`object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] ${project.imageStyle}`}
                      />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080d1b]/70 via-transparent to-transparent" />

                    <div className="absolute left-6 top-6 rounded-full border border-white/15 bg-[#080d1b]/70 px-4 py-2 backdrop-blur-md">
                      <span className="font-mono text-xs text-cyan-300">
                        PROJECT / {project.number}
                      </span>
                    </div>

                    <div className="absolute bottom-6 right-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#080d1b]/60 text-white backdrop-blur-md transition-all duration-300 group-hover:border-cyan-400 group-hover:bg-blue-600">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  {/* Project information */}
                  <div className="flex flex-col justify-between gap-5 py-6 sm:flex-row sm:items-start">
                    <div className="max-w-xl">
                      <p className="font-mono text-xs tracking-wider text-cyan-400">
                        {project.category}
                      </p>

                      <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-slate-100 transition-colors group-hover:text-cyan-300 sm:text-3xl">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex max-w-xs flex-wrap gap-2 sm:justify-end">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="h-fit rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
