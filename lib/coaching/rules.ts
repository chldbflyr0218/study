import { coachingSubjects, subjectLabels, subjectStrategies, weaknessActions } from "@/lib/coaching/subjects";
import type { CoachingSubjectPlan, GradeProfile, StudyCoachingResult, Subject } from "@/types/admission";

function getCurrentGrade(profile: GradeProfile, subject: Subject) {
  return profile.schoolGrades[subject as keyof GradeProfile["schoolGrades"]] ?? 5;
}

function getTargetGrade(profile: GradeProfile, subject: Subject, currentGrade: number) {
  return Math.max(1, profile.targetGrades[subject] ?? currentGrade - 1);
}

function getPriority(currentGrade: number, targetGrade: number): CoachingSubjectPlan["priority"] {
  if (currentGrade >= 4 || currentGrade - targetGrade >= 2) return "높음";
  if (currentGrade === 3 || currentGrade - targetGrade === 1) return "보통";
  return "유지";
}

function getDiagnosis(subject: Subject, currentGrade: number, targetGrade: number) {
  const label = subjectLabels[subject];

  if (currentGrade >= 4) {
    return `${label}는 개념 공백을 먼저 줄여야 합니다. 목표 ${targetGrade}등급까지는 기본 개념과 쉬운 유형의 반복이 가장 중요합니다.`;
  }

  if (currentGrade === 3) {
    return `${label}는 중간 구간입니다. 약점 단원을 압축하고 오답 원인을 줄이면 목표 ${targetGrade}등급에 접근할 수 있습니다.`;
  }

  if (currentGrade === 2) {
    return `${label}는 상위권 진입 단계입니다. 실전 시간 관리와 고난도 선별 훈련이 필요합니다.`;
  }

  return `${label}는 유지 전략이 중요합니다. 실수를 줄이고 심화 탐구와 서술형 완성도를 높이세요.`;
}

function createSubjectPlan(profile: GradeProfile, subject: Subject): CoachingSubjectPlan {
  const currentGrade = getCurrentGrade(profile, subject);
  const targetGrade = getTargetGrade(profile, subject, currentGrade);
  const weaknesses = profile.weaknesses[subject] ?? [];
  const strategy = subjectStrategies[subject];

  return {
    subject,
    label: subjectLabels[subject],
    currentGrade,
    targetGrade,
    priority: getPriority(currentGrade, targetGrade),
    diagnosis: getDiagnosis(subject, currentGrade, targetGrade),
    dailyRoutine: strategy.daily,
    weeklyRoutine: strategy.weekly,
    weaknessActions:
      weaknesses.length > 0
        ? weaknesses.map((weakness) => weaknessActions[weakness])
        : ["취약 유형을 선택하면 더 구체적인 보완 루틴을 제공할 수 있습니다."],
    examStrategy: strategy.exam,
  };
}

function createMockExamAdvice(profile: GradeProfile) {
  const advice = [
    {
      subject: "korean" as const,
      grade: profile.mockExamGrades.korean,
      method:
        "국어 모의고사: 비문학은 지문 구조를 먼저 표시하고, 문학은 선지의 근거 표현을 본문에서 찾는 연습을 하세요.",
    },
    {
      subject: "math" as const,
      grade: profile.mockExamGrades.math,
      method:
        "수학 모의고사: 1~10번 기본 문제는 시간을 줄이고, 11~15번 유형은 오답 풀이 과정을 3줄로 요약하세요.",
    },
    {
      subject: "english" as const,
      grade: profile.mockExamGrades.english,
      method:
        "영어 모의고사: 듣기와 어휘는 매일 짧게 유지하고, 빈칸/순서/삽입 유형은 지시어와 연결어 표시를 습관화하세요.",
    },
    {
      subject: "koreanHistory" as const,
      grade: profile.mockExamGrades.koreanHistory,
      method:
        "한국사 모의고사: 시대 순서표를 먼저 외운 뒤, 사료 속 키워드로 사건명과 원인/결과를 연결하세요.",
    },
    {
      subject: "inquiry1" as const,
      grade: profile.mockExamGrades.inquiry1,
      method:
        "탐구1 모의고사: 개념 암기보다 자료 해석 실수를 줄이는 것이 중요합니다. 그래프/표 문제를 매주 묶어서 풀어보세요.",
    },
    {
      subject: "inquiry2" as const,
      grade: profile.mockExamGrades.inquiry2,
      method:
        "탐구2 모의고사: 오답을 개념 부족, 자료 해석, 시간 부족으로 나눠 기록하고 가장 많은 유형부터 보완하세요.",
    },
  ];

  return advice.map((item) => {
    if (item.grade >= 5) return `${item.method} 현재 ${item.grade}등급이므로 기본 개념 복구를 먼저 하세요.`;
    if (item.grade >= 3) return `${item.method} 현재 ${item.grade}등급이므로 약점 유형을 고정해 반복하세요.`;
    return `${item.method} 현재 ${item.grade}등급이므로 실전 시간 관리와 실수 방지에 집중하세요.`;
  });
}

function createElectiveAdvice(profile: GradeProfile) {
  if (profile.electiveSubjects.length === 0) {
    return [
      "선택 과목을 입력하면 성취도 기반 보완 전략, 수행평가 준비법, 세특 연결 학습을 제안합니다.",
    ];
  }

  return profile.electiveSubjects.map((subject) => {
    const base = `${subject.name}(${subject.semester}, ${subject.credits}학점)`;

    if (subject.achievement === "A") {
      return `${base}: 성취도 A입니다. 개념 이해는 안정적이므로 심화 탐구 주제 1개를 정하고, 발표/보고서/관련 독서로 세특에 남길 근거를 만드세요.`;
    }

    if (subject.achievement === "B") {
      return `${base}: 성취도 B입니다. 수행평가 채점 기준표를 다시 확인하고, 핵심 개념을 친구에게 설명하듯 5문장으로 정리하세요. 틀린 활동지는 제출 전 기준에 맞춰 보완하세요.`;
    }

    return `${base}: 성취도 C입니다. 먼저 교과서 핵심 개념과 활동지 기본 문항을 다시 풀어 안정적인 이해를 만드세요. 수행평가는 주제보다 요구 조건 충족을 우선하세요.`;
  });
}

export function createStudyCoaching(profile: GradeProfile): StudyCoachingResult {
  const subjectPlans = coachingSubjects.map((subject) => createSubjectPlan(profile, subject));
  const prioritySubjects = [...subjectPlans]
    .sort((a, b) => {
      const priorityScore = { 높음: 3, 보통: 2, 유지: 1 };
      return priorityScore[b.priority] - priorityScore[a.priority] || b.currentGrade - a.currentGrade;
    })
    .slice(0, 3);

  return {
    prioritySubjects,
    subjectPlans,
    weeklyChecklist: [
      "월요일: 우선 개선 과목 1개 개념 복구",
      "화요일: 수학/과학 또는 국어/영어 오답 재풀이",
      "수요일: 취약 유형 집중 훈련 40분",
      "목요일: 학교 시험 범위 요약 노트 정리",
      "금요일: 시간 제한 미니 테스트",
      "토요일: 한 주 오답 원인 분류",
      "일요일: 다음 주 목표 등급과 공부량 조정",
    ],
    mockExamAdvice: createMockExamAdvice(profile),
    electiveAdvice: createElectiveAdvice(profile),
  };
}
