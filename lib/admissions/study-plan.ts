import { getSubjectLabel } from "@/lib/admissions/score";
import type { Department, GradeProfile, StudyAdvice, Subject } from "@/types/admission";

function getCurrentGrade(profile: GradeProfile, subject: Subject) {
  if (subject in profile.schoolGrades) {
    return profile.schoolGrades[subject as keyof GradeProfile["schoolGrades"]];
  }

  return profile.mockExamGrades[subject as keyof GradeProfile["mockExamGrades"]] ?? 5;
}

function getMethod(subject: Subject, gap: number) {
  const label = getSubjectLabel(subject);

  const bySubject: Record<Subject, string> = {
    korean:
      "비문학은 매일 2지문, 문학은 작품별 핵심 표현을 정리하고 주 2회 서술형 답안 구조를 훈련하세요.",
    math:
      "오답 노트를 단원별로 분리하고 같은 유형 3문제를 연속으로 풀어 풀이 패턴을 고정하세요.",
    english:
      "매일 30분 구문 독해 후 20분 빈칸/순서 유형만 집중 연습하고, 모르는 표현은 당일 복습하세요.",
    social:
      "개념-사례-키워드 3단 요약 노트를 만들고, 주 2회 단원별 미니 테스트로 암기 정확도를 점검하세요.",
    science:
      "개념 정의를 먼저 암기한 뒤 실험/그래프 해석 문제를 묶어서 풀고 오답 원인을 유형화하세요.",
    inquiry1:
      "선택 과목의 빈출 주제를 1페이지로 정리하고, 주 1회 시간 제한 모의 풀이를 진행하세요.",
    inquiry2:
      "오답 문항을 개념 부족/실수/시간 관리로 분류하고, 약점 유형 문제를 매주 보완하세요.",
    koreanHistory:
      "시대 순서를 먼저 잡고 사료 키워드와 사건의 원인/결과를 연결해 암기하세요.",
  };

  if (gap >= 2) {
    return `${label}는 개념 공백이 큰 상태입니다. 2주 동안 개념서 1회독 + 기본 문제 위주로 복구하고, 이후 기출 적용으로 넘어가세요. ${bySubject[subject]}`;
  }

  if (gap === 1) {
    return `${label}는 한 등급 상승이 목표입니다. 약점 단원 3개를 고정하고 정확도 80%를 먼저 만든 뒤 실전 시간을 줄이세요. ${bySubject[subject]}`;
  }

  return `${label}는 현재 등급을 유지하면서 실전 감각을 높이는 단계입니다. 주 1회 모의 테스트와 오답 원인 기록을 유지하세요. ${bySubject[subject]}`;
}

export function createStudyPlan(profile: GradeProfile, department: Department): StudyAdvice[] {
  return department.requiredSubjects.map((subject) => {
    const currentGrade = getCurrentGrade(profile, subject);
    const targetGrade = Math.max(1, Math.floor(department.baselineGrade));
    const gap = currentGrade - targetGrade;

    return {
      subject,
      currentGrade,
      targetGrade,
      priority: gap >= 2 ? "높음" : gap === 1 ? "보통" : "유지",
      method: getMethod(subject, gap),
    };
  });
}
