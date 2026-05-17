import type { CommunityCategory } from "@/types/admission";

export const communityCategoryLabels: Record<CommunityCategory, string> = {
  "study-method": "공부법",
  "subject-question": "과목별 질문",
  resource: "자료 공유",
  "wrong-answer": "오답 노트",
  "exam-review": "시험 후기",
  elective: "선택 과목/수행평가",
};

export const communityCategories = Object.entries(communityCategoryLabels) as [
  CommunityCategory,
  string,
][];
