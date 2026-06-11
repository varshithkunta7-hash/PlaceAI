import type { Roadmap, StudentProfile } from "./types";

export function generateRoadmap(profile: StudentProfile): Roadmap {
  const needsAptitude = profile.aptitude_score < 70;
  const needsCoding = profile.coding_score < 70;
  const needsCommunication = profile.communication_score < 70;

  const roadmap: Roadmap = {
    roadmap: [
      {
        week: 1,
        title: "Foundation Building & Assessment",
        tasks: [
          "Take a full-length mock aptitude test to identify weak topics",
          "Solve 20 basic DSA problems (Arrays, Strings, Sorting) on LeetCode",
          "Review core OOP concepts: Encapsulation, Inheritance, Polymorphism",
          "Set up a GitHub profile and push at least one well-documented project",
          "Practice 15 quantitative aptitude problems daily",
        ],
        focus_areas: ["Aptitude Fundamentals", "DSA Basics", "OOP Concepts"],
      },
      {
        week: 2,
        title: "Core Technical Skills & SQL Mastery",
        tasks: [
          "Complete SQL fundamentals: SELECT, JOINs, GROUP BY on HackerRank",
          "Solve 25 medium DSA problems (Linked Lists, Stacks, Queues, Trees)",
          "Study DBMS: Normalization, ER Diagrams, ACID Properties",
          "Practice logical reasoning and verbal ability (20 problems/day)",
          "Build or refine a project with proper documentation and deployment",
        ],
        focus_areas: ["SQL & DBMS", "DSA – Intermediate", "Logical Reasoning"],
      },
      {
        week: 3,
        title: "Advanced Practice & Resume Preparation",
        tasks: [
          "Solve 20 advanced DSA problems (Dynamic Programming, Graphs)",
          "Draft and refine your resume using the STAR format",
          "Practice 3 mock technical interviews on Pramp or with peers",
          "Study system design basics: Load Balancing, Caching, Scaling",
          "Complete a timed mock aptitude test and analyze mistakes",
        ],
        focus_areas: ["DSA – Advanced", "Resume Building", "Mock Interviews"],
      },
      {
        week: 4,
        title: "Interview Readiness & Final Preparation",
        tasks: [
          "Practice 5 full mock interviews (2 technical + 2 HR + 1 managerial)",
          "Prepare answers for top 30 HR interview questions",
          "Review all previously solved DSA problems and weak topics",
          "Practice group discussion topics and presentation skills",
          "Do a final comprehensive mock test covering all areas",
        ],
        focus_areas: ["HR Preparation", "Mock Interviews", "Final Revision"],
      },
    ],
    summary:
      "A comprehensive 30-day roadmap focusing on technical fundamentals, interview confidence, and placement readiness.",
  };

  if (needsCoding) {
    roadmap.roadmap[0].tasks[1] =
      "Start DSA from scratch: Learn Arrays and basic sorting algorithms";
    roadmap.roadmap[0].focus_areas.push("Programming Basics");
  }

  if (needsCommunication) {
    roadmap.roadmap[1].tasks.push(
      "Join online speaking practice groups (e.g., Toastmasters)"
    );
    roadmap.roadmap[2].tasks[2] =
      "Practice 5 mock HR interviews focusing on communication clarity";
  }

  if (needsAptitude) {
    roadmap.roadmap[0].tasks[4] =
      "Study aptitude basics: Arithmetic, Percentages, Profit & Loss";
  }

  return roadmap;
}
