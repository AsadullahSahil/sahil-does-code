
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { CiLinkedin } from "react-icons/ci";
import { Brand } from "@/components/ui/brand";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.07] bg-[#070B16]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:py-20">
          {/* Brand and introduction */}
          <div className="max-w-sm">
            <Brand />

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Building thoughtful digital experiences through modern web
              development, creative problem-solving, and knowledge sharing.
            </p>

            <a
              href="mailto:sahildoescode@gmail.com"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
            >
              <Mail size={16} />
              sahildoescode@gmail.com
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Navigation
            </h3>

            <ul className="mt-6 space-y-4">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-cyan-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="text-sm font-semibold text-white">
              Connect
            </h3>

            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-400">
              Find me on professional platforms and explore my development work.
            </p>

            <div className="mt-5 flex gap-3">
              <a
                href="https://github.com/AsadullahSahil"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
              >
                <SiGithub size={19} role="img" aria-label="GitHub"/>
              </a>

              <a
                href="https://www.linkedin.com/in/sahildoescode/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:border-blue-500/40 hover:bg-blue-500/10 hover:text-white"
              >
                <CiLinkedin size={19} role="img" aria-label="Linkedin"/>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/[0.07] py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted">
            © 2026 SahilDoesCode. All rights reserved.
          </p>

          <p className="text-muted">
            Designed & developed with{" "}
            <span className="text-cyan-400">purpose</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}
