"use client";

import {
  Bar,
  BarChart,
  Cell,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  IndianRupee,
  Map,
  Target,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getScoreBreakdown } from "@/lib/placement-engine";
import type { AnalysisResult } from "@/lib/types";

const RISK_STYLES = {
  Low: "text-emerald-400 bg-emerald-500/15 ring-emerald-500/30",
  Medium: "text-amber-400 bg-amber-500/15 ring-amber-500/30",
  High: "text-red-400 bg-red-500/15 ring-red-500/30",
};

const TIER_STYLES = {
  top: "bg-purple-500/20 text-purple-300",
  mid: "bg-blue-500/20 text-blue-300",
  entry: "bg-zinc-500/20 text-zinc-300",
};

const CHART_COLORS = ["#a855f7", "#6366f1", "#3b82f6", "#14b8a6", "#22c55e"];

interface ResultsDashboardProps {
  result: AnalysisResult;
}

export function ResultsDashboard({ result }: ResultsDashboardProps) {
  const { profile, placement, package: pkg, companies, skillGap, roadmap } = result;
  const breakdown = getScoreBreakdown(profile);
  const radarData = breakdown.map((d) => ({ subject: d.skill, score: d.score }));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-white">
            {profile.name ? `${profile.name}'s` : "Your"} Placement Report
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            {profile.branch} · Analyzed {new Date(result.analyzed_at).toLocaleString()}
          </p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ${RISK_STYLES[placement.risk_level]}`}
        >
          {placement.risk_level} Risk
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Target className="size-5 text-purple-400" />}
          label="Placement Probability"
          value={`${placement.probability}%`}
          sub={`Strength score: ${placement.strength_score}`}
        />
        <StatCard
          icon={<IndianRupee className="size-5 text-emerald-400" />}
          label="Expected Package"
          value={`${pkg.predicted_package} LPA`}
          sub={`Range: ${pkg.package_min} – ${pkg.package_max} LPA`}
        />
        <StatCard
          icon={<TrendingUp className="size-5 text-blue-400" />}
          label="Top Company Match"
          value={companies[0]?.company ?? "—"}
          sub={`${companies[0]?.match_percentage ?? 0}% match`}
        />
        <StatCard
          icon={<AlertTriangle className="size-5 text-amber-400" />}
          label="Skills to Improve"
          value={String(skillGap.missing_skills.length)}
          sub="Missing or weak areas"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
          <CardHeader>
            <CardTitle className="text-white">Skill Radar</CardTitle>
            <CardDescription className="text-zinc-400">
              Your profile across key placement dimensions
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#a1a1aa", fontSize: 12 }} />
                <Radar
                  dataKey="score"
                  stroke="#a855f7"
                  fill="#a855f7"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
          <CardHeader>
            <CardTitle className="text-white">Score Breakdown</CardTitle>
            <CardDescription className="text-zinc-400">Individual skill scores out of 100</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={breakdown} layout="vertical" margin={{ left: 20 }}>
                <XAxis type="number" domain={[0, 100]} tick={{ fill: "#a1a1aa", fontSize: 11 }} />
                <YAxis
                  type="category"
                  dataKey="skill"
                  width={90}
                  tick={{ fill: "#a1a1aa", fontSize: 11 }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                  {breakdown.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Building2 className="size-5 text-purple-400" />
            Company Recommendations
          </CardTitle>
          <CardDescription className="text-zinc-400">
            Top 5 companies matched to your profile
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {companies.map((c, i) => (
            <div
              key={c.company}
              className="flex items-center gap-4 rounded-lg border border-white/5 bg-white/5 px-4 py-3"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-sm font-bold text-purple-300">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-white">{c.company}</span>
                  <span className={`rounded px-1.5 py-0.5 text-xs capitalize ${TIER_STYLES[c.tier]}`}>
                    {c.tier}
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all"
                    style={{ width: `${c.match_percentage}%` }}
                  />
                </div>
              </div>
              <span className="shrink-0 text-lg font-semibold text-purple-300">
                {c.match_percentage}%
              </span>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <CheckCircle2 className="size-5 text-emerald-400" />
              Strengths & Weaknesses
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ListSection title="Strengths" items={skillGap.strengths} variant="success" />
            <ListSection title="Weaknesses" items={skillGap.weaknesses} variant="warning" />
            <ListSection title="Missing Skills" items={skillGap.missing_skills} variant="neutral" />
          </CardContent>
        </Card>

        <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
          <CardHeader>
            <CardTitle className="text-white">Recommendations</CardTitle>
            <CardDescription className="text-zinc-400">
              Actionable steps to improve placement readiness
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {skillGap.recommendations.map((rec, i) => (
                <li key={i} className="flex gap-3 text-sm text-zinc-300">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-purple-500/20 text-xs font-medium text-purple-300">
                    {i + 1}
                  </span>
                  {rec}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-white">
            <Map className="size-5 text-indigo-400" />
            30-Day Preparation Roadmap
          </CardTitle>
          <CardDescription className="text-zinc-400">{roadmap.summary}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {roadmap.roadmap.map((week) => (
            <div
              key={week.week}
              className="rounded-xl border border-white/5 bg-white/[0.03] p-4"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-xs font-medium text-indigo-300">
                  Week {week.week}
                </span>
                <h4 className="font-medium text-white">{week.title}</h4>
              </div>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {week.focus_areas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <ul className="space-y-1.5">
                {week.tasks.map((task, i) => (
                  <li key={i} className="flex gap-2 text-sm text-zinc-400">
                    <span className="text-purple-500">•</span>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
      <CardContent className="pt-4">
        <div className="mb-2">{icon}</div>
        <p className="text-xs text-zinc-500">{label}</p>
        <p className="mt-1 text-2xl font-bold text-white">{value}</p>
        <p className="mt-1 text-xs text-zinc-400">{sub}</p>
      </CardContent>
    </Card>
  );
}

function ListSection({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant: "success" | "warning" | "neutral";
}) {
  const Icon =
    variant === "success" ? CheckCircle2 : variant === "warning" ? XCircle : AlertTriangle;
  const color =
    variant === "success"
      ? "text-emerald-400"
      : variant === "warning"
        ? "text-amber-400"
        : "text-zinc-400";

  if (items.length === 0) {
    return null;
  }

  return (
    <div>
      <h4 className={`mb-2 flex items-center gap-1.5 text-sm font-medium ${color}`}>
        <Icon className="size-4" />
        {title}
      </h4>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-zinc-400">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
