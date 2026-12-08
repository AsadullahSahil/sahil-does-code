
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export function ContactCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/5 py-24 sm:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[130px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.07),transparent_65%)]" />
      </div>

      <ScrollReveal className="relative mx-auto max-w-5xl px-6 text-center lg:px-8">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Have a project in mind?
        </span>

        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
          Let&apos;s build something
          <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            meaningful together.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
          Whether you have a project to discuss, need a website, or want to
          explore an opportunity, I&apos;d be glad to hear from you.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
          >
            Start a Conversation
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

          <a
            href="mailto:sahildoescode@gmail.com"
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-semibold text-slate-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.06] hover:text-white"
          >
            <Mail size={17} />
            Email Me
          </a>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          Prefer email?{" "}
          <a
            href="mailto:sahildoescode@gmail.com"
            className="text-cyan-400 transition-colors hover:text-cyan-300"
          >
            sahildoescode@gmail.com
          </a>
        </p>
      </ScrollReveal>
    </section>
  );
}
