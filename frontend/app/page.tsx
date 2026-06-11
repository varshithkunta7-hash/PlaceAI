import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Building2,
  Map,
  Sparkles,
  Target,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";

const FEATURES = [
  {
    icon: Target,
    title: "Placement Probability",
    description:
      "Get an instant readiness score and risk level based on your academic and skill profile.",
  },
  {
    icon: BarChart3,
    title: "Salary Estimate",
    description:
      "See expected CTC range in LPA with a transparent formula — no black-box models.",
  },
  {
    icon: Building2,
    title: "Company Matching",
    description:
      "Discover which campus recruiters best match your CGPA, coding, and communication scores.",
  },
  {
    icon: Map,
    title: "30-Day Roadmap",
    description:
      "Receive a structured week-by-week preparation plan tailored to your weak areas.",
  },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712]">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-purple-600/20 blur-[120px] animate-pulse-slow" />
      <div className="pointer-events-none absolute bottom-0 right-0 size-[400px] rounded-full bg-indigo-600/10 blur-[100px]" />

      <SiteHeader />

      <main className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <section className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1.5 text-sm text-purple-300">
            <Sparkles className="size-4" />
            100% client-side · No API keys required
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your AI{" "}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Placement Copilot
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
            PlaceAI helps college students predict placement readiness, estimate salary,
            find matching companies, analyze skill gaps, and build a 30-day prep plan —
            all running locally in your browser.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/analyze">
              <Button
                size="lg"
                className="h-11 bg-purple-600 px-8 text-white hover:bg-purple-500"
              >
                Start Free Analysis
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </section>

        <section className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="glass-card rounded-2xl p-6 transition-transform hover:-translate-y-1"
            >
              <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-purple-500/15 ring-1 ring-purple-500/25">
                <Icon className="size-5 text-purple-400" />
              </div>
              <h3 className="font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
            </div>
          ))}
        </section>

        <section className="mt-24 rounded-2xl border border-white/10 bg-white/[0.02] p-8 sm:p-12">
          <h2 className="text-center text-2xl font-semibold text-white">How it works</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {[
              { step: "1", text: "Enter your CGPA, test scores, projects, and internships" },
              { step: "2", text: "Our rule-based engine analyzes your profile instantly" },
              { step: "3", text: "Review predictions, company matches, and your prep roadmap" },
            ].map(({ step, text }) => (
              <div key={step} className="text-center">
                <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-purple-600/20 text-xl font-bold text-purple-300 ring-1 ring-purple-500/30">
                  {step}
                </div>
                <p className="text-sm text-zinc-400">{text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
