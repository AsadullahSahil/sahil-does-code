
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Code2,
} from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-6 py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-2xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-400">
          <Code2 size={30} />
        </div>

        <p className="mt-10 font-mono text-sm tracking-[0.3em] text-cyan-400">
          ERROR 404
        </p>

        <h1 className="mt-5 text-5xl font-bold tracking-tight text-white sm:text-7xl">
          Lost in the
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            digital space?
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-lg text-base leading-8 text-slate-400">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back to something useful.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
          >
            <ArrowLeft size={17} />
            Back to homepage
          </Link>

          <Link
            href="/work"
            className="group inline-flex items-center gap-2 rounded-xl border border-white/10 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-cyan-400/30 hover:text-cyan-400"
          >
            Explore projects
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <p className="mt-16 font-mono text-xs text-slate-600">
          SAHILDOESCODE / PAGE NOT FOUND
        </p>
      </div>
    </main>
  );
}
