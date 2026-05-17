import type { Department, RecommendedSubject, University } from "@/types/admission";

const engineeringRecommendedSubjects: RecommendedSubject[] = [
  {
    name: "미적분",
    importance: "high",
    reason: "공학계열 수학 기반 학습 역량을 보여주는 핵심 과목입니다.",
    bonusByAchievement: { A: 0.12, B: 0.07, C: 0.03 },
  },
  {
    name: "물리학",
    importance: "high",
    reason: "공학 전공의 기초 개념 이해와 연결됩니다.",
    bonusByAchievement: { A: 0.12, B: 0.07, C: 0.03 },
  },
  {
    name: "인공지능 기초",
    importance: "medium",
    reason: "소프트웨어/컴퓨터 계열 관심도와 탐구 경험을 보여줄 수 있습니다.",
    bonusByAchievement: { A: 0.08, B: 0.05, C: 0.02 },
  },
];

const humanitiesRecommendedSubjects: RecommendedSubject[] = [
  {
    name: "사회문제 탐구",
    importance: "high",
    reason: "인문사회 계열의 자료 해석과 논증 역량을 보여줍니다.",
    bonusByAchievement: { A: 0.1, B: 0.06, C: 0.03 },
  },
  {
    name: "심화 국어",
    importance: "medium",
    reason: "독해력과 표현력을 보완하는 권장 과목입니다.",
    bonusByAchievement: { A: 0.08, B: 0.05, C: 0.02 },
  },
];

const businessRecommendedSubjects: RecommendedSubject[] = [
  {
    name: "경제 수학",
    importance: "high",
    reason: "경영/경제 계열의 정량적 사고 역량과 연결됩니다.",
    bonusByAchievement: { A: 0.1, B: 0.06, C: 0.03 },
  },
  {
    name: "경제",
    importance: "medium",
    reason: "상경계열 기본 개념 이해를 보여주는 과목입니다.",
    bonusByAchievement: { A: 0.08, B: 0.05, C: 0.02 },
  },
];

const medicalRecommendedSubjects: RecommendedSubject[] = [
  {
    name: "생명과학",
    importance: "high",
    reason: "보건/의료 계열의 기초 전공 적합성과 연결됩니다.",
    bonusByAchievement: { A: 0.12, B: 0.07, C: 0.03 },
  },
  {
    name: "화학",
    importance: "medium",
    reason: "의료 및 생명 계열 기초 학습 역량을 보완합니다.",
    bonusByAchievement: { A: 0.08, B: 0.05, C: 0.02 },
  },
];

export const universities: University[] = [
  { id: "snu", name: "서울대학교", region: "서울", type: "national" },
  { id: "yonsei", name: "연세대학교", region: "서울", type: "private" },
  { id: "korea", name: "고려대학교", region: "서울", type: "private" },
  { id: "hanyang", name: "한양대학교", region: "서울", type: "private" },
  { id: "sungkyun", name: "성균관대학교", region: "서울/수원", type: "private" },
  { id: "busan", name: "부산대학교", region: "부산", type: "national" },
  { id: "kyungpook", name: "경북대학교", region: "대구", type: "national" },
  { id: "chungnam", name: "충남대학교", region: "대전", type: "national" },
];

export const departments: Department[] = [
  {
    id: "snu-computer",
    universityId: "snu",
    name: "컴퓨터공학부",
    track: "engineering",
    baselineGrade: 1.25,
    requiredSubjects: ["math", "science", "english"],
    weights: { math: 0.38, science: 0.32, english: 0.15, korean: 0.1, social: 0.05 },
    recommendedSubjects: engineeringRecommendedSubjects,
    notes: "수학과 과학 성취도가 가장 중요합니다.",
  },
  {
    id: "yonsei-business",
    universityId: "yonsei",
    name: "경영학과",
    track: "business",
    baselineGrade: 1.45,
    requiredSubjects: ["korean", "math", "english"],
    weights: { korean: 0.25, math: 0.3, english: 0.25, social: 0.15, science: 0.05 },
    recommendedSubjects: businessRecommendedSubjects,
    notes: "국어, 수학, 영어의 균형이 중요합니다.",
  },
  {
    id: "korea-education",
    universityId: "korea",
    name: "교육학과",
    track: "education",
    baselineGrade: 1.65,
    requiredSubjects: ["korean", "english", "social"],
    weights: { korean: 0.32, english: 0.25, social: 0.28, math: 0.1, science: 0.05 },
    recommendedSubjects: humanitiesRecommendedSubjects,
    notes: "국어 독해력과 사회 교과 이해도를 함께 봅니다.",
  },
  {
    id: "hanyang-mechanical",
    universityId: "hanyang",
    name: "기계공학부",
    track: "engineering",
    baselineGrade: 1.85,
    requiredSubjects: ["math", "science", "english"],
    weights: { math: 0.38, science: 0.32, english: 0.15, korean: 0.1, social: 0.05 },
    recommendedSubjects: engineeringRecommendedSubjects,
    notes: "수학 문제 해결력과 물리 기반 학습이 유리합니다.",
  },
  {
    id: "sungkyun-software",
    universityId: "sungkyun",
    name: "소프트웨어학과",
    track: "engineering",
    baselineGrade: 1.75,
    requiredSubjects: ["math", "science", "english"],
    weights: { math: 0.42, science: 0.28, english: 0.15, korean: 0.1, social: 0.05 },
    recommendedSubjects: engineeringRecommendedSubjects,
    notes: "수학 등급 개선이 합격 가능성에 큰 영향을 줍니다.",
  },
  {
    id: "busan-nursing",
    universityId: "busan",
    name: "간호학과",
    track: "medical",
    baselineGrade: 2.05,
    requiredSubjects: ["science", "english", "korean"],
    weights: { science: 0.35, english: 0.25, korean: 0.2, math: 0.15, social: 0.05 },
    recommendedSubjects: medicalRecommendedSubjects,
    notes: "과학과 영어를 안정적으로 유지해야 합니다.",
  },
  {
    id: "kyungpook-electronics",
    universityId: "kyungpook",
    name: "전자공학부",
    track: "engineering",
    baselineGrade: 2.35,
    requiredSubjects: ["math", "science", "english"],
    weights: { math: 0.38, science: 0.32, english: 0.15, korean: 0.1, social: 0.05 },
    recommendedSubjects: engineeringRecommendedSubjects,
    notes: "수학과 과학의 기본기 보완이 핵심입니다.",
  },
  {
    id: "chungnam-public",
    universityId: "chungnam",
    name: "행정학부",
    track: "humanities",
    baselineGrade: 2.75,
    requiredSubjects: ["korean", "english", "social"],
    weights: { korean: 0.32, english: 0.25, social: 0.28, math: 0.1, science: 0.05 },
    recommendedSubjects: humanitiesRecommendedSubjects,
    notes: "국어와 사회 과목의 꾸준한 등급 관리가 중요합니다.",
  },
];
