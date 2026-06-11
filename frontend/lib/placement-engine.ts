import type { PackagePrediction, PlacementPrediction, StudentProfile } from "./types";

/** Weighted composite score (0–100) from student profile */
export function calculateStrengthScore(profile: StudentProfile): number {
  const score =
    profile.cgpa * 10 * 0.25 +
    profile.aptitude_score * 0.2 +
    profile.coding_score * 0.25 +
    profile.communication_score * 0.15 +
    profile.projects * 5 * 0.05 +
    profile.internships * 10 * 0.05 +
    profile.certifications * 5 * 0.05;

  return Math.round(Math.min(100, Math.max(0, score)) * 10) / 10;
}

/** Sigmoid-based placement probability — no ML model required */
export function predictPlacement(profile: StudentProfile): PlacementPrediction {
  const strength = calculateStrengthScore(profile);
  const raw = 1 / (1 + Math.exp(-0.08 * (strength - 50)));
  const probability = Math.round(raw * 100 * 100) / 100;

  let risk_level: PlacementPrediction["risk_level"];
  if (probability >= 80) risk_level = "Low";
  else if (probability >= 50) risk_level = "Medium";
  else risk_level = "High";

  return { probability, risk_level, strength_score: strength };
}

/** Estimate salary from strength score */
export function predictPackage(profile: StudentProfile): PackagePrediction {
  const strength = calculateStrengthScore(profile);
  const base = 3.0 + (strength - 30) * 0.12;
  const predicted = Math.round(Math.max(base, 2.0) * 100) / 100;
  const package_min = Math.round(predicted * 0.8 * 100) / 100;
  const package_max = Math.round(predicted * 1.2 * 100) / 100;

  return { predicted_package: predicted, package_min, package_max };
}

/** Score breakdown for charts */
export function getScoreBreakdown(profile: StudentProfile) {
  return [
    { skill: "CGPA", score: Math.round((profile.cgpa / 10) * 100), fullMark: 100 },
    { skill: "Aptitude", score: profile.aptitude_score, fullMark: 100 },
    { skill: "Coding", score: profile.coding_score, fullMark: 100 },
    { skill: "Communication", score: profile.communication_score, fullMark: 100 },
    {
      skill: "Experience",
      score: Math.min(
        100,
        profile.projects * 15 + profile.internships * 25 + profile.certifications * 10
      ),
      fullMark: 100,
    },
  ];
}
