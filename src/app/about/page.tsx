
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Workflow,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export const metadata: Metadata = {
  title: "About | SahilDoesCode",
  description:
    "Learn more about Sahil, a full-stack developer and web development instructor focused on building thoughtful digital experiences.",

  alternates: {
    canonical: "/about",
  },

  openGraph: {
    title: "About | SahilDoesCode",
    description:
      "Learn more about Sahil, a full-stack developer and web development instructor focused on building thoughtful digital experiences.",
    url: "/about",
    type: "website",
  },
};

const principles = [
  {
    number: "01",
    title: "Thoughtful problem solving",
    description:
      "Good development starts with understanding the problem. I focus on the purpose behind each project before deciding how to build it.",
  },
  {
    number: "02",
    title: "Clean and maintainable code",
    description:
      "I value clear structure, reusable components, and maintainable solutions that make projects easier to improve over time.",
  },
  {
    number: "03",
    title: "User-focused experiences",
    description:
      "A website should do more than look attractive. It should be intuitive, accessible, responsive, and useful to the people using it.",
  },
  {
    number: "04",
    title: "Continuous improvement",
    description:
      "Technology evolves, and so should the way we build. I value curiosity, thoughtful experimentation, and better engineering practices.",
  },
];

const focusAreas = [
  "Modern frontend development",
  "Full-stack web applications",
  "Responsive interface development",
  "Reusable component architecture",
  "Website performance and usability",
  "Web development education",
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Page introduction */}
      <section className="relative border-b border-white/10">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="hero-reveal relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-12 lg:pb-28 lg:pt-40">
          <p className="mb-6 font-mono text-sm tracking-[0.2em] text-cyan-400">
            ABOUT ME / 01
          </p>

          <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Building with purpose.
            <span className="block text-slate-500">
              Creating with curiosity.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            I’m Sahil, a Full-Stack Developer and Web Development Instructor
            passionate about creating modern digital experiences and making
            technology easier to understand.
          </p>
        </div>
      </section>

      {/* Professional introduction */}
      <section className="py-24 sm:py-24 lg:py-32">
        <ScrollReveal className="mx-auto grid max-w-7xl gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
          <div>
            <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
              MY BACKGROUND / 02
            </p>

            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Development is more than writing code.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-slate-400">
            <p>
              I work across modern web development, bringing together interface
              design, frontend engineering, and application development to
              create useful digital products.
            </p>

            <p>
              My approach combines attention to detail with practical
              problem-solving. From structuring a user interface to building
              reusable components, I aim to make every part of a project
              purposeful and consistent.
            </p>

            <p>
              Alongside development, I have an interest in teaching web
              technologies. Helping others understand the fundamentals and
              develop practical skills is an important part of my professional
              identity.
            </p>

            <p>
              Through SahilDoesCode, I share my professional work, development
              interests, and the kind of digital experiences I enjoy building.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Focus areas */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-28">
          <ScrollReveal className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
                WHAT I FOCUS ON / 03
              </p>

              <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Connecting technology with meaningful experiences.
              </h2>

              <p className="mt-6 max-w-lg leading-8 text-slate-400">
                My work brings together several areas of web development,
                with an emphasis on thoughtful implementation and practical
                results.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {focusAreas.map((area, index) => (
                <ScrollReveal key={area} delay={index * 80}>
                  <div className="flex min-h-24 items-center gap-3 rounded-xl border border-white/10 bg-[#101a30]/70 p-5 transition-colors hover:border-cyan-400/30">
                    <span className="font-mono text-xs text-cyan-400">
                      0{index + 1}
                    </span>
                    <span className="text-sm font-medium text-slate-200">
                      {area}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Professional principles */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
            HOW I APPROACH MY WORK / 04
          </p>

          <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Principles behind every project.
          </h2>

          <p className="mt-5 leading-8 text-slate-400">
            A professional result comes from more than choosing the right
            framework. It comes from the decisions made throughout the
            development process.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {principles.map((principle, index) => (
            <ScrollReveal key={principle.number} delay={index * 120}>
              <article
                className="rounded-2xl border border-white/10 bg-[#101a30]/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40"
              >
                <span className="font-mono text-sm text-cyan-400">
                  {principle.number}
                </span>

                <h3 className="mt-5 text-xl font-semibold text-slate-100">
                  {principle.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {principle.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Development and teaching */}
      <section className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:px-12 lg:py-28">
          <ScrollReveal>
            <article className="rounded-2xl border border-white/10 bg-[#101a30]/60 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                <Code2 size={24} />
              </div>

              <h2 className="mt-7 text-2xl font-semibold">
                Web Development
              </h2>

              <p className="mt-4 leading-8 text-slate-400">
                I enjoy working across the web development process—from
                translating ideas into interfaces to developing structured,
                responsive, and maintainable web applications.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Frontend", "Full-Stack", "UI Engineering"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <article className="rounded-2xl border border-white/10 bg-[#101a30]/60 p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <GraduationCap size={24} />
              </div>

              <h2 className="mt-7 text-2xl font-semibold">
                Web Development Education
              </h2>

              <p className="mt-4 leading-8 text-slate-400">
                Teaching has helped shape the way I approach technology. I
                value breaking down complex topics, explaining practical
                concepts, and helping people build a strong foundation in web
                development.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["HTML", "CSS", "Web Fundamentals"].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12 lg:py-32">
        <ScrollReveal className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#14264a] to-[#0c1428] p-8 sm:p-12 lg:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-400/10 blur-[100px]" />

          <div className="relative max-w-2xl">
            <div className="flex items-center gap-3 text-sm text-cyan-300">
              <Workflow size={18} />
              <span className="font-mono tracking-wider">
                LET&apos;S BUILD SOMETHING
              </span>
            </div>

            <h2 className="mt-6 font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              Have an idea worth building?
            </h2>

            <p className="mt-6 leading-8 text-slate-300">
              Whether you have a project in mind or simply want to discuss
              an idea, I’d be glad to hear from you.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Get in touch
              <ArrowRight size={17} />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
