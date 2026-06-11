import { recommendCompanies } from "./company-matcher";
import { predictPackage, predictPlacement } from "./placement-engine";
import { generateRoadmap } from "./roadmap";
import { analyzeSkillGap } from "./skill-gap";
import type { AnalysisResult, StudentProfile } from "./types";

export function runFullAnalysis(profile: StudentProfile): AnalysisResult {
  return {
    profile,
    placement: predictPlacement(profile),
    package: predictPackage(profile),
    companies: recommendCompanies(profile),
    skillGap: analyzeSkillGap(profile),
    roadmap: generateRoadmap(profile),
    analyzed_at: new Date().toISOString(),
  };
}
