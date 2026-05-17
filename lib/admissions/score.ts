import { departments, universities } from "@/lib/admissions/sample-data";
import {
  calculateElectiveBonus,
  calculateRecommendedSubjectMatches,
} from "@/lib/admissions/recommended-subjects";
import type { AnalysisResult, Department, GradeProfile, Subject } from "@/types/admission";

const defaultWeights: Partial<Record<Subject, number>> = {
  korean: 0.2,
  math: 0.22,
  english: 0.2,
  social: 0.14,
  science: 0.14,
  koreanHistory: 0.04,
  inquiry1: 0.05,
  inquiry2: 0.05,
};

export function getSubjectLabel(subject: Subject) {
  const labels: Record<Subject, string> = {
    korean: "국어",
    math: "수학",
    english: "영어",
    social: "사회",
    science: "과학",
    inquiry1: "탐구1",
    inquiry2: "탐구2",
    koreanHistory: "한국사",
  };

  return labels[subject];
}

function getGrade(profile: GradeProfile, subject: Subject) {
  if (subject in profile.schoolGrades) {
    return profile.schoolGrades[subject as keyof GradeProfile["schoolGrades"]];
  }

  if (subject in profile.mockExamGrades) {
    return profile.mockExamGrades[subject as keyof GradeProfile["mockExamGrades"]];
  }

  return 5;
}

export function calculateWeightedGrade(profile: GradeProfile, department: Department) {
  const weights = { ...defaultWeights, ...department.weights };
  const entries = Object.entries(weights) as [Subject, number][];
  const totalWeight = entries.reduce((sum, [, weight]) => sum + weight, 0);
  const weightedSum = entries.reduce((sum, [subject, weight]) => {
    return sum + getGrade(profile, subject) * weight;
  }, 0);

  return Number((weightedSum / totalWeight).toFixed(2));
}

export function calculateAdjustedGrade(profile: GradeProfile, department: Department) {
  const baseScore = calculateWeightedGrade(profile, department);
  const recommendedSubjectMatches = calculateRecommendedSubjectMatches(
    profile.electiveSubjects,
    department,
  );
  const electiveBonus = calculateElectiveBonus(recommendedSubjectMatches);
  const adjustedScore = Number(Math.max(1, baseScore - electiveBonus).toFixed(2));

  return {
    baseScore,
    adjustedScore,
    electiveBonus,
    recommendedSubjectMatches,
  };
}

function getChance(gap: number) {
  if (gap <= -0.35) return "안정";
  if (gap <= 0.15) return "적정";
  if (gap <= 0.55) return "소신";
  return "도전";
}

function getProbability(gap: number) {
  const probability = 78 - gap * 45;
  return Math.max(12, Math.min(92, Math.round(probability)));
}

export function analyzeDepartment(profile: GradeProfile, department: Department): AnalysisResult {
  const university = universities.find((item) => item.id === department.universityId);

  if (!university) {
    throw new Error(`University not found: ${department.universityId}`);
  }

  const { baseScore, adjustedScore, electiveBonus, recommendedSubjectMatches } =
    calculateAdjustedGrade(profile, department);
  const userScore = adjustedScore;
  const gap = Number((userScore - department.baselineGrade).toFixed(2));

  return {
    department,
    university,
    chance: getChance(gap),
    probability: getProbability(gap),
    userScore,
    baseScore,
    electiveBonus,
    recommendedSubjectMatches,
    targetScore: department.baselineGrade,
    gap,
  };
}

export function findTargetDepartment(universityName: string, departmentName: string) {
  const normalize = (value: string) =>
    value.trim().toLowerCase().replace(/\s+/g, "").replace(/대학교|대학/g, "");

  const normalizedUniversity = normalize(universityName);
  const normalizedDepartment = normalize(departmentName);
  const tokens = (value: string) => value.split(/[^a-z0-9가-힣]+/).filter(Boolean);

  const entries = departments.map((department) => {
    const university = universities.find((item) => item.id === department.universityId);
    return {
      department,
      university,
      normalizedUniversity: normalize(university?.name ?? ""),
      normalizedDepartment: normalize(department.name),
    };
  });

  if (!normalizedUniversity && !normalizedDepartment) {
    return undefined;
  }

  const exact = entries.find((entry) => {
    return (
      entry.normalizedUniversity.includes(normalizedUniversity) &&
      entry.normalizedDepartment.includes(normalizedDepartment)
    );
  });
  if (exact) return exact.department;

  const byDepartment = entries.find((entry) =>
    entry.normalizedDepartment.includes(normalizedDepartment),
  );
  if (byDepartment) return byDepartment.department;

  const byUniversity = entries.find((entry) =>
    entry.normalizedUniversity.includes(normalizedUniversity),
  );
  if (byUniversity) return byUniversity.department;

  const departmentTokens = tokens(normalizedDepartment);
  const universityTokens = tokens(normalizedUniversity);

  const scored = entries
    .map((entry) => {
      let score = 0;

      if (normalizedDepartment && entry.normalizedDepartment.includes(normalizedDepartment)) score += 6;
      if (normalizedUniversity && entry.normalizedUniversity.includes(normalizedUniversity)) score += 5;

      for (const token of departmentTokens) {
        if (entry.normalizedDepartment.includes(token)) score += 2;
      }
      for (const token of universityTokens) {
        if (entry.normalizedUniversity.includes(token)) score += 2;
      }

      return { score, department: entry.department };
    })
    .sort((a, b) => b.score - a.score);

  return scored[0]?.score > 0 ? scored[0].department : undefined;
}

export function recommendDepartments(profile: GradeProfile, target?: Department) {
  return departments
    .filter((department) => !target || department.id !== target.id)
    .filter((department) => !target || department.track === target.track || department.track === profile.interestTrack)
    .map((department) => analyzeDepartment(profile, department))
    .sort((a, b) => {
      if (b.probability !== a.probability) return b.probability - a.probability;
      return a.targetScore - b.targetScore;
    })
    .slice(0, 4);
}

export const defaultGradeProfile: GradeProfile = {
  curriculumVersion: "2022_REVISED",
  gradeScale: "FIVE_LEVEL",
  schoolGrades: {
    korean: 2,
    math: 2,
    english: 2,
    social: 3,
    science: 2,
  },
  mockExamGrades: {
    korean: 2,
    math: 3,
    english: 2,
    koreanHistory: 3,
    inquiry1: 3,
    inquiry2: 2,
  },
  electiveSubjects: [
    {
      id: "default-math",
      name: "미적분",
      type: "general",
      achievement: "A",
      credits: 4,
      semester: "2학년 1학기",
    },
    {
      id: "default-physics",
      name: "물리학",
      type: "career",
      achievement: "B",
      credits: 3,
      semester: "2학년 2학기",
    },
  ],
  targetGrades: {
    korean: 1,
    math: 1,
    english: 1,
  },
  weaknesses: {
    korean: ["reading"],
    math: ["concept", "mistakes"],
    english: ["memorization"],
  },
  interestTrack: "engineering",
};
