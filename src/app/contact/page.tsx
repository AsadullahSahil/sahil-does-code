
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { CiLinkedin } from "react-icons/ci";
import { ContactForm } from "@/components/sections/contact-form";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

export const metadata: Metadata = {
  title: "Contact | SahilDoesCode",
  description:
    "Get in touch with SahilDoesCode about website development, frontend projects, full-stack applications, and web development training.",

  alternates: {
    canonical: "/contact",
  },

  openGraph: {
    title: "Contact | SahilDoesCode",
    description:
      "Get in touch with SahilDoesCode about website development, frontend projects, full-stack applications, and web development training.",
    url: "/contact",
    type: "website",
  },
};

const contactLinks = [
  {
    label: "Email",
    value: "sahildoescode@gmail.com",
    href: "mailto:sahildoescode@gmail.com",
    icon: Mail,
    external: false,
  },
  {
    label: "GitHub",
    value: "Explore my development work",
    href: "https://github.com/AsadullahSahil",
    icon: SiGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/sahildoescode/",
    icon: CiLinkedin,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative border-b border-white/10">
        <div className="absolute -right-40 -top-32 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

        <div className="hero-reveal relative mx-auto max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:px-12 lg:pb-24 lg:pt-40">
          <p className="mb-6 font-mono text-sm tracking-[0.2em] text-cyan-400">
            CONTACT / 01
          </p>

          <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Have something
            <span className="block text-slate-500">in mind?</span>
            <span className="block">Let&apos;s talk.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
            Have a project to discuss, a website that needs improvement, or
            an idea you want to bring to life? I&apos;d be glad to hear about it.
          </p>
        </div>
      </section>

      {/* Contact content */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:px-12 lg:py-28">
        {/* Contact information */}
        <ScrollReveal>
          <aside>
            <p className="font-mono text-sm tracking-[0.2em] text-cyan-400">
              GET IN TOUCH / 02
            </p>

            <h2 className="mt-5 max-w-md font-heading text-3xl font-semibold tracking-tight">
              Let&apos;s find the right way forward.
            </h2>

            <p className="mt-5 max-w-md leading-8 text-slate-400">
              Tell me a little about what you&apos;re planning. You can reach me
              directly or send a project inquiry using the form.
            </p>

            <div className="mt-10 space-y-4">
              {contactLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-white/10 bg-[#101a30]/40 p-4 transition-colors hover:border-cyan-400/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-cyan-400">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-200">
                        {item.label}
                      </p>
                      <p className="mt-1 truncate text-sm text-slate-400">
                        {item.value}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="shrink-0 text-slate-500 transition-colors group-hover:text-cyan-400"
                    />
                  </Link>
                );
              })}
            </div>

            <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="flex items-center gap-3">
                <MessageCircle size={19} className="text-cyan-400" />
                <h3 className="text-sm font-semibold text-slate-200">
                  A good starting point
                </h3>
              </div>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                You don&apos;t need a complete project specification. A short
                explanation of your idea and goals is enough to start a
                conversation.
              </p>
            </div>
          </aside>
        </ScrollReveal>

        {/* Inquiry form */}
        <div>
          <ContactForm />
        </div>
      </section>

      {/* Closing statement */}
      <section className="border-t border-white/10 bg-white/[0.02]">
        <ScrollReveal className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-12 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-lg font-semibold text-slate-200">
              SahilDoesCode
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Full-Stack Developer & Web Development Instructor
            </p>
          </div>

          <p className="text-sm text-slate-500">
            Building thoughtful digital experiences.
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
