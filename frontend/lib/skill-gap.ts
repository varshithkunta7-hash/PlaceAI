import type { SkillGapAnalysis, StudentProfile } from "./types";

export function analyzeSkillGap(profile: StudentProfile): SkillGapAnalysis {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const missing_skills: string[] = [];
  const recommendations: string[] = [];

  if (profile.cgpa >= 8) {
    strengths.push("Strong academic record with excellent CGPA");
  } else if (profile.cgpa >= 6.5) {
    strengths.push("Good academic foundation");
  } else {
    weaknesses.push("Academic performance needs improvement");
    recommendations.push("Focus on improving CGPA by reviewing core subjects");
  }

  if (profile.aptitude_score >= 75) {
    strengths.push("Strong aptitude and logical reasoning skills");
  } else if (profile.aptitude_score < 50) {
    weaknesses.push("Aptitude and logical reasoning need significant improvement");
    missing_skills.push("Quantitative Aptitude");
    recommendations.push(
      "Practice aptitude problems daily on platforms like IndiaBix or PrepInsta"
    );
  }

  if (profile.coding_score >= 75) {
    strengths.push("Excellent programming and problem-solving abilities");
  } else if (profile.coding_score >= 50) {
    weaknesses.push("Coding skills are average — room for improvement");
    missing_skills.push("Data Structures & Algorithms");
    recommendations.push(
      "Solve at least 2 DSA problems daily on LeetCode or HackerRank"
    );
  } else {
    weaknesses.push("Weak programming fundamentals");
    missing_skills.push("Data Structures & Algorithms", "Object-Oriented Programming");
    recommendations.push(
      "Learn one language thoroughly, then practice DSA from scratch"
    );
  }

  if (profile.communication_score >= 75) {
    strengths.push("Strong communication and interpersonal skills");
  } else if (profile.communication_score >= 50) {
    weaknesses.push("Communication skills need polishing");
    recommendations.push(
      "Practice mock interviews and group discussions regularly"
    );
  } else {
    weaknesses.push("Poor communication skills — a major placement barrier");
    missing_skills.push("Verbal Communication & Presentation Skills");
    recommendations.push(
      "Take a communication course and practice daily speaking exercises"
    );
  }

  if (profile.projects >= 3) {
    strengths.push(`Good project portfolio with ${profile.projects} projects`);
  } else {
    missing_skills.push("Hands-on Project Experience");
    recommendations.push("Build 2–3 real-world projects using modern tech stacks");
  }

  if (profile.internships >= 1) {
    strengths.push("Has industry internship experience");
  } else {
    missing_skills.push("Industry Internship Experience");
    recommendations.push(
      "Apply for internships on LinkedIn, Internshala, or company career pages"
    );
  }

  if (profile.certifications === 0) {
    missing_skills.push("Professional Certifications");
    recommendations.push(
      "Obtain relevant certifications (AWS, Google, Microsoft) to stand out"
    );
  }

  for (const skill of [
    "SQL & Database Management",
    "System Design Basics",
    "Git & Version Control",
  ]) {
    if (missing_skills.length < 5 && !missing_skills.includes(skill)) {
      missing_skills.push(skill);
    }
  }

  return {
    strengths: strengths.slice(0, 5),
    weaknesses: weaknesses.slice(0, 5),
    missing_skills: missing_skills.slice(0, 5),
    recommendations: recommendations.slice(0, 5),
  };
}
