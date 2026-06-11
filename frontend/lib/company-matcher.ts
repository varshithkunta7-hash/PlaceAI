import type { CompanyMatch, StudentProfile } from "./types";

interface CompanyProfile {
  min_cgpa: number;
  min_coding: number;
  min_communication: number;
  cgpa_weight: number;
  coding_weight: number;
  communication_weight: number;
  tier: CompanyMatch["tier"];
}

const COMPANIES: Record<string, CompanyProfile> = {
  "TCS Digital": {
    min_cgpa: 7.5,
    min_coding: 70,
    min_communication: 60,
    cgpa_weight: 0.3,
    coding_weight: 0.4,
    communication_weight: 0.3,
    tier: "top",
  },
  Infosys: {
    min_cgpa: 6.5,
    min_coding: 55,
    min_communication: 50,
    cgpa_weight: 0.35,
    coding_weight: 0.35,
    communication_weight: 0.3,
    tier: "mid",
  },
  Accenture: {
    min_cgpa: 6.0,
    min_coding: 50,
    min_communication: 55,
    cgpa_weight: 0.3,
    coding_weight: 0.3,
    communication_weight: 0.4,
    tier: "mid",
  },
  Cognizant: {
    min_cgpa: 6.0,
    min_coding: 50,
    min_communication: 50,
    cgpa_weight: 0.35,
    coding_weight: 0.35,
    communication_weight: 0.3,
    tier: "mid",
  },
  Virtusa: {
    min_cgpa: 6.5,
    min_coding: 60,
    min_communication: 50,
    cgpa_weight: 0.3,
    coding_weight: 0.4,
    communication_weight: 0.3,
    tier: "mid",
  },
  Wipro: {
    min_cgpa: 5.5,
    min_coding: 45,
    min_communication: 45,
    cgpa_weight: 0.35,
    coding_weight: 0.35,
    communication_weight: 0.3,
    tier: "entry",
  },
  Capgemini: {
    min_cgpa: 6.0,
    min_coding: 50,
    min_communication: 55,
    cgpa_weight: 0.3,
    coding_weight: 0.3,
    communication_weight: 0.4,
    tier: "mid",
  },
  IBM: {
    min_cgpa: 7.0,
    min_coding: 65,
    min_communication: 55,
    cgpa_weight: 0.3,
    coding_weight: 0.4,
    communication_weight: 0.3,
    tier: "top",
  },
  HCL: {
    min_cgpa: 5.5,
    min_coding: 45,
    min_communication: 45,
    cgpa_weight: 0.35,
    coding_weight: 0.35,
    communication_weight: 0.3,
    tier: "entry",
  },
  Deloitte: {
    min_cgpa: 7.0,
    min_coding: 60,
    min_communication: 65,
    cgpa_weight: 0.25,
    coding_weight: 0.35,
    communication_weight: 0.4,
    tier: "top",
  },
};

function calculateMatch(
  profile: StudentProfile,
  company: CompanyProfile
): number {
  const cgpaNorm = (profile.cgpa / 10) * 100;
  let weighted =
    cgpaNorm * company.cgpa_weight +
    profile.coding_score * company.coding_weight +
    profile.communication_score * company.communication_weight;

  let penalty = 1;
  if (profile.cgpa < company.min_cgpa) penalty *= 0.7;
  if (profile.coding_score < company.min_coding) penalty *= 0.7;
  if (profile.communication_score < company.min_communication) penalty *= 0.7;

  return Math.round(Math.min(weighted * penalty, 100) * 10) / 10;
}

export function recommendCompanies(
  profile: StudentProfile,
  topN = 5
): CompanyMatch[] {
  return Object.entries(COMPANIES)
    .map(([company, config]) => ({
      company,
      match_percentage: calculateMatch(profile, config),
      tier: config.tier,
    }))
    .sort((a, b) => b.match_percentage - a.match_percentage)
    .slice(0, topN);
}
