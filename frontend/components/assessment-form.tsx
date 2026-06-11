"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DEFAULT_PROFILE, type StudentProfile } from "@/lib/types";

interface AssessmentFormProps {
  onSubmit: (profile: StudentProfile) => void;
  initial?: StudentProfile;
}

const BRANCHES = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Other",
];

export function AssessmentForm({ onSubmit, initial }: AssessmentFormProps) {
  const [profile, setProfile] = useState<StudentProfile>(initial ?? DEFAULT_PROFILE);

  function update<K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) {
    setProfile((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(profile);
  }

  return (
    <Card className="glass-card border-white/10 bg-transparent text-white ring-0">
      <CardHeader>
        <CardTitle className="text-xl text-white">Student Profile</CardTitle>
        <CardDescription className="text-zinc-400">
          Enter your academic scores and experience. All analysis runs locally in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-300">
                Name
              </Label>
              <Input
                id="name"
                className="glass-input border-white/10 bg-white/5 text-white"
                placeholder="Your name"
                value={profile.name}
                onChange={(e) => update("name", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch" className="text-zinc-300">
                Branch
              </Label>
              <select
                id="branch"
                className="glass-input h-8 w-full rounded-lg px-2.5 text-sm text-white"
                value={profile.branch}
                onChange={(e) => update("branch", e.target.value)}
              >
                {BRANCHES.map((b) => (
                  <option key={b} value={b} className="bg-gray-900">
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <ScoreSlider
            label="CGPA"
            value={profile.cgpa}
            min={0}
            max={10}
            step={0.1}
            onChange={(v) => update("cgpa", v)}
          />
          <ScoreSlider
            label="Aptitude Score"
            value={profile.aptitude_score}
            min={0}
            max={100}
            onChange={(v) => update("aptitude_score", v)}
          />
          <ScoreSlider
            label="Coding Score"
            value={profile.coding_score}
            min={0}
            max={100}
            onChange={(v) => update("coding_score", v)}
          />
          <ScoreSlider
            label="Communication Score"
            value={profile.communication_score}
            min={0}
            max={100}
            onChange={(v) => update("communication_score", v)}
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <NumberField
              label="Projects"
              value={profile.projects}
              onChange={(v) => update("projects", v)}
            />
            <NumberField
              label="Internships"
              value={profile.internships}
              onChange={(v) => update("internships", v)}
            />
            <NumberField
              label="Certifications"
              value={profile.certifications}
              onChange={(v) => update("certifications", v)}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-purple-600 text-white hover:bg-purple-500 sm:w-auto"
          >
            Run Placement Analysis
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function ScoreSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label className="text-zinc-300">{label}</Label>
        <span className="rounded-md bg-purple-500/20 px-2 py-0.5 text-sm font-medium text-purple-300">
          {value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-purple-500"
      />
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="space-y-2">
      <Label className="text-zinc-300">{label}</Label>
      <Input
        type="number"
        min={0}
        max={20}
        className="glass-input border-white/10 bg-white/5 text-white"
        value={value}
        onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
      />
    </div>
  );
}
