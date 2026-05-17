import type { Subject, WeaknessType } from "@/types/admission";

export const coachingSubjects: Subject[] = ["korean", "math", "english"];

export const subjectLabels: Record<Subject, string> = {
  korean: "국어",
  math: "수학",
  english: "영어",
  social: "사회",
  science: "과학",
  inquiry1: "탐구1",
  inquiry2: "탐구2",
  koreanHistory: "한국사",
};

export const weaknessLabels: Record<WeaknessType, string> = {
  concept: "개념 부족",
  problemSolving: "문제 적용",
  memorization: "암기 유지",
  reading: "독해/자료 해석",
  timeManagement: "시간 관리",
  mistakes: "실수 관리",
};

export const subjectStrategies: Record<Subject, { daily: string[]; weekly: string[]; exam: string }> = {
  korean: {
    daily: ["비문학 2지문을 구조 표시하며 읽기", "문학 작품의 인물/갈등/표현법 5줄 요약", "틀린 선지의 근거 문장 표시"],
    weekly: ["주 2회 30분 제한 독해 세트 풀이", "오답 선지를 유형별로 정리", "서술형 답안 2문항 작성 후 표현 다듬기"],
    exam: "시험 2주 전부터는 새 작품보다 학교 프린트와 기출 선지를 반복해 근거 찾기 속도를 올리세요.",
  },
  math: {
    daily: ["개념 예제 20분 복습", "같은 유형 기본 문제 5문항 반복", "오답은 풀이가 막힌 줄을 표시"],
    weekly: ["약점 단원 1개를 정해 유형별 20문항 풀이", "계산 실수만 따로 모아 재풀이", "시간 제한 없이 정확도 80% 먼저 만들기"],
    exam: "시험 직전에는 어려운 문제보다 자주 틀린 유형과 계산 실수 패턴을 2회 이상 다시 푸세요.",
  },
  english: {
    daily: ["핵심 어휘 30개 누적 복습", "구문 5문장 끊어 읽기", "빈칸/순서/삽입 중 한 유형만 집중 풀이"],
    weekly: ["주 1회 지문 5개를 시간 제한으로 풀기", "틀린 문장의 해석 오류 원인 기록", "학교 본문 표현을 영작으로 복습"],
    exam: "시험 범위 본문은 문장 순서, 빈칸, 어법 포인트를 함께 표시하며 반복하세요.",
  },
  social: {
    daily: ["개념-사례-키워드 3단 요약", "헷갈리는 용어 5개 비교 정리", "자료 해석 문제 3문항 풀이"],
    weekly: ["단원별 백지 복습", "기출 선지 OX 변형", "오답 개념을 교과서 문장으로 다시 확인"],
    exam: "암기 후 바로 문제를 풀기보다 사례와 자료 해석까지 연결해 선지 판단 근거를 만드세요.",
  },
  science: {
    daily: ["개념 정의 10개 암기", "그래프/실험 조건 읽기 연습", "계산형 공식 적용 문제 3문항 풀이"],
    weekly: ["실험 과정과 결과를 표로 재정리", "단원별 대표 유형 재풀이", "오답을 개념/계산/자료해석으로 분류"],
    exam: "시험 전에는 실험 조건이 바뀐 변형 문제를 중심으로 풀어 개념 적용력을 확인하세요.",
  },
  inquiry1: {
    daily: ["핵심 개념 20분 복습", "자료 해석 3문항 풀이"],
    weekly: ["시간 제한 미니 테스트", "오답 유형 정리"],
    exam: "빈출 주제를 1페이지로 압축해 반복하세요.",
  },
  inquiry2: {
    daily: ["핵심 개념 20분 복습", "자료 해석 3문항 풀이"],
    weekly: ["시간 제한 미니 테스트", "오답 유형 정리"],
    exam: "빈출 주제를 1페이지로 압축해 반복하세요.",
  },
  koreanHistory: {
    daily: ["시대 흐름 10분 복습", "핵심 사건 원인과 결과 3개 정리"],
    weekly: ["연표 빈칸 채우기", "사료 해석 문제 10문항 풀이"],
    exam: "시험 전에는 시대 순서와 사료 키워드를 함께 암기하세요.",
  },
};

export const weaknessActions: Record<WeaknessType, string> = {
  concept: "개념 부족: 교과서 정의를 자기 말로 바꿔 쓰고 기본 예제만 먼저 반복하세요.",
  problemSolving: "문제 적용: 풀이 전에 조건, 구하는 값, 사용할 개념을 3줄로 적고 시작하세요.",
  memorization: "암기 유지: 당일-3일 뒤-7일 뒤 누적 복습 알림을 만들어 반복하세요.",
  reading: "독해/자료 해석: 지문이나 자료의 핵심어에 표시하고 근거 문장을 반드시 남기세요.",
  timeManagement: "시간 관리: 처음에는 정확도 중심, 이후 같은 세트를 80% 시간으로 다시 풀어보세요.",
  mistakes: "실수 관리: 실수 전용 노트를 만들어 계산/표기/조건 누락을 분리해 기록하세요.",
};
