export interface StudentProfile {
  name: string;
  branch: string;
  cgpa: number;
  aptitude_score: number;
  coding_score: number;
  communication_score: number;
  projects: number;
  internships: number;
  certifications: number;
}

export interface PlacementPrediction {
  probability: number;
  risk_level: "Low" | "Medium" | "High";
  strength_score: number;
}

export interface PackagePrediction {
  predicted_package: number;
  package_min: number;
  package_max: number;
}

export interface CompanyMatch {
  company: string;
  match_percentage: number;
  tier: "top" | "mid" | "entry";
}

export interface SkillGapAnalysis {
  strengths: string[];
  weaknesses: string[];
  missing_skills: string[];
  recommendations: string[];
}

export interface WeekPlan {
  week: number;
  title: string;
  tasks: string[];
  focus_areas: string[];
}

export interface Roadmap {
  roadmap: WeekPlan[];
  summary: string;
}

export interface AnalysisResult {
  profile: StudentProfile;
  placement: PlacementPrediction;
  package: PackagePrediction;
  companies: CompanyMatch[];
  skillGap: SkillGapAnalysis;
  roadmap: Roadmap;
  analyzed_at: string;
}

export const DEFAULT_PROFILE: StudentProfile = {
  name: "",
  branch: "Computer Science",
  cgpa: 7.5,
  aptitude_score: 65,
  coding_score: 60,
  communication_score: 65,
  projects: 2,
  internships: 1,
  certifications: 1,
};
