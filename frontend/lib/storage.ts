import type { AnalysisResult } from "./types";

const HISTORY_KEY = "placeai_history";
const MAX_HISTORY = 10;

export function saveAnalysis(result: AnalysisResult): void {
  if (typeof window === "undefined") return;
  const history = getHistory();
  history.unshift(result);
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(history.slice(0, MAX_HISTORY))
  );
}

export function getHistory(): AnalysisResult[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? (JSON.parse(raw) as AnalysisResult[]) : [];
  } catch {
    return [];
  }
}

export function clearHistory(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(HISTORY_KEY);
}
