"use client";

import { useCallback, useState } from "react";
import { History, RotateCcw } from "lucide-react";
import { AssessmentForm } from "@/components/assessment-form";
import { ResultsDashboard } from "@/components/results-dashboard";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { runFullAnalysis } from "@/lib/analyze";
import { clearHistory, getHistory, saveAnalysis } from "@/lib/storage";
import type { AnalysisResult, StudentProfile } from "@/lib/types";

export default function AnalyzePage() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  const handleSubmit = useCallback((profile: StudentProfile) => {
    const analysis = runFullAnalysis(profile);
    saveAnalysis(analysis);
    setResult(analysis);
    setHistory(getHistory());
    setShowHistory(false);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  const loadHistory = useCallback((item: AnalysisResult) => {
    setResult(item);
    setShowHistory(false);
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
  }, []);

  const toggleHistory = useCallback(() => {
    setShowHistory((prev) => {
      const next = !prev;
      if (next) setHistory(getHistory());
      return next;
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#030712]">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern" />
      <SiteHeader />

      <main className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Placement Analysis</h1>
            <p className="mt-1 text-zinc-400">
              Fill in your profile and get instant results — no server, no API keys.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
              onClick={toggleHistory}
            >
              <History className="size-4" />
              History
            </Button>
            {result && (
              <Button
                variant="outline"
                className="border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10 hover:text-white"
                onClick={() => setResult(null)}
              >
                <RotateCcw className="size-4" />
                New Analysis
              </Button>
            )}
          </div>
        </div>

        {showHistory && (
          <div className="glass-card mb-8 rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-medium text-white">Recent Analyses</h3>
              {history.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-zinc-400 hover:text-white"
                  onClick={handleClearHistory}
                >
                  Clear all
                </Button>
              )}
            </div>
            {history.length === 0 ? (
              <p className="text-sm text-zinc-500">No saved analyses yet.</p>
            ) : (
              <ul className="space-y-2">
                {history.map((item, i) => (
                  <li key={i}>
                    <button
                      type="button"
                      onClick={() => loadHistory(item)}
                      className="flex w-full items-center justify-between rounded-lg border border-white/5 bg-white/5 px-4 py-2.5 text-left text-sm transition-colors hover:border-purple-500/30 hover:bg-purple-500/10"
                    >
                      <span className="text-white">
                        {item.profile.name || "Anonymous"} · {item.profile.branch}
                      </span>
                      <span className="text-zinc-400">
                        {item.placement.probability}% · {new Date(item.analyzed_at).toLocaleDateString()}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {!result && <AssessmentForm onSubmit={handleSubmit} />}

        {result && (
          <div id="results" className="space-y-8">
            <AssessmentForm onSubmit={handleSubmit} initial={result.profile} />
            <ResultsDashboard result={result} />
          </div>
        )}
      </main>
    </div>
  );
}
