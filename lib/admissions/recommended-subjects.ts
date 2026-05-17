import type {
  Department,
  ElectiveSubject,
  RecommendedSubject,
  RecommendedSubjectMatch,
} from "@/types/admission";

const maxElectiveBonus = 0.3;

function normalizeSubjectName(value: string) {
  return value.replace(/\s+/g, "").toLowerCase();
}

function getImportanceMultiplier(importance: RecommendedSubject["importance"]) {
  if (importance === "high") return 1;
  if (importance === "medium") return 0.8;
  return 0.6;
}

function getCreditMultiplier(credits: number) {
  if (credits >= 4) return 1.15;
  if (credits >= 3) return 1;
  return 0.85;
}

export function calculateRecommendedSubjectMatches(
  electiveSubjects: ElectiveSubject[],
  department: Department,
): RecommendedSubjectMatch[] {
  return department.recommendedSubjects.map((recommendedSubject) => {
    const matchedSubject = electiveSubjects.find((subject) => {
      return normalizeSubjectName(subject.name).includes(normalizeSubjectName(recommendedSubject.name));
    });

    if (!matchedSubject) {
      return {
        recommendedSubject,
        bonus: 0,
        status: "missing",
      };
    }

    const baseBonus = recommendedSubject.bonusByAchievement[matchedSubject.achievement];
    const bonus = Number(
      (
        baseBonus *
        getImportanceMultiplier(recommendedSubject.importance) *
        getCreditMultiplier(matchedSubject.credits)
      ).toFixed(2),
    );

    return {
      recommendedSubject,
      matchedSubject,
      bonus,
      status: "matched",
    };
  });
}

export function calculateElectiveBonus(matches: RecommendedSubjectMatch[]) {
  const total = matches.reduce((sum, match) => sum + match.bonus, 0);
  return Number(Math.min(maxElectiveBonus, total).toFixed(2));
}
