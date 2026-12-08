
"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Send,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";
import { ScrollReveal } from "@/components/animations/scroll-reveal";

const projectTypes = [
  "Business Website",
  "Landing Page",
  "Frontend Development",
  "Full-Stack Web Application",
  "Website Redesign",
  "HTML/CSS Training",
  "Other",
];

const budgetRanges = [
  "Not sure yet",
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $3,000",
  "$3,000+",
];

type FormStatus = "idle" | "sending" | "success" | "error";

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setFeedback("The contact form is not configured yet.");
      return;
    }

    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");

    const payload = {
      access_key: accessKey,
      name,
      email,
      projectType: String(formData.get("projectType") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
      subject: `New portfolio inquiry from ${name}`,
      from_name: "SahilDoesCode Portfolio",
      botcheck: String(formData.get("botcheck") ?? ""),
    };

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: Web3FormsResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to send your message. Please try again."
        );
      }

      setStatus("success");
      setFeedback(
        result.message || "Your message has been sent successfully."
      );

      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <ScrollReveal>
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-white/10 bg-[#101a30]/60 p-6 sm:p-8"
      >
        <div className="mb-8">
          <div className="flex items-center gap-2 text-cyan-400">
            <Send size={17} />
            <span className="font-mono text-xs tracking-[0.16em]">
              PROJECT INQUIRY
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-semibold text-slate-100">
            Tell me about your project.
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            Share a few details below. The more I understand your idea, the
            easier it will be to discuss the right approach.
          </p>
        </div>

        {/* Honeypot field for basic spam filtering */}
        <div
          aria-hidden="true"
          className="absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <label htmlFor="botcheck">Leave this field empty</label>
          <input
            id="botcheck"
            name="botcheck"
            type="checkbox"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Your name <span className="text-cyan-400">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="John Smith"
              required
              minLength={2}
              maxLength={80}
              disabled={status === "sending"}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Email address <span className="text-cyan-400">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="john@example.com"
              required
              maxLength={254}
              disabled={status === "sending"}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="projectType"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              What do you need?
            </label>
            <select
              id="projectType"
              name="projectType"
              defaultValue=""
              disabled={status === "sending"}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b]/70 px-4 py-3 text-sm text-slate-300 outline-none transition focus:border-cyan-400/60 disabled:opacity-60"
            >
              <option value="">Select a service</option>
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="budget"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Estimated budget
            </label>
            <select
              id="budget"
              name="budget"
              defaultValue=""
              disabled={status === "sending"}
              className="w-full rounded-xl border border-white/10 bg-[#080d1b]/70 px-4 py-3 text-sm text-slate-300 outline-none transition focus:border-cyan-400/60 disabled:opacity-60"
            >
              <option value="">Select a range</option>
              {budgetRanges.map((range) => (
                <option key={range} value={range}>
                  {range}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-slate-300"
            >
              Project details <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder="Tell me about your idea, goals, requirements, or any challenges you're trying to solve..."
              required
              minLength={10}
              maxLength={5000}
              disabled={status === "sending"}
              className="w-full resize-y rounded-xl border border-white/10 bg-[#080d1b]/70 px-4 py-3 text-sm leading-7 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400/60 disabled:opacity-60"
            />
            <p className="mt-2 text-xs text-slate-500">
              Please provide at least 10 characters.
            </p>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? (
            <>
              Sending message
              <LoaderCircle size={17} className="animate-spin" />
            </>
          ) : (
            <>
              Submit inquiry
              <ArrowRight size={17} />
            </>
          )}
        </button>

        {status === "success" && (
          <div
            role="status"
            className="mt-6 flex items-start gap-3 rounded-xl border border-cyan-400/20 bg-cyan-400/5 p-4"
          >
            <CheckCircle2
              size={20}
              className="mt-0.5 shrink-0 text-cyan-400"
            />
            <div>
              <p className="text-sm font-medium text-slate-200">
                Message sent successfully!
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                {feedback}
              </p>
            </div>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-400/5 p-4"
          >
            <AlertCircle
              size={20}
              className="mt-0.5 shrink-0 text-red-400"
            />
            <div>
              <p className="text-sm font-medium text-slate-200">
                Message could not be sent.
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                {feedback}
              </p>
            </div>
          </div>
        )}

        <p className="mt-5 text-xs leading-6 text-slate-500">
          Your information is used to respond to your project inquiry.
        </p>
      </form>
    </ScrollReveal>
  );
}
