export type Track = "engineering" | "humanities" | "business" | "education" | "medical";

export type Subject =
  | "korean"
  | "math"
  | "english"
  | "social"
  | "science"
  | "inquiry1"
  | "inquiry2"
  | "koreanHistory";

export type GradeMap = Record<Subject, number>;
export type CurriculumVersion = "2022_REVISED";
export type GradeScale = "FIVE_LEVEL";
export type AchievementLevel = "A" | "B" | "C";
export type ElectiveSubjectType = "general" | "career" | "convergence";
export type WeaknessType =
  | "concept"
  | "problemSolving"
  | "memorization"
  | "reading"
  | "timeManagement"
  | "mistakes";

export type ElectiveSubject = {
  id: string;
  name: string;
  type: ElectiveSubjectType;
  achievement: AchievementLevel;
  credits: number;
  semester: string;
};

export type RecommendedSubject = {
  name: string;
  importance: "high" | "medium" | "low";
  reason: string;
  bonusByAchievement: Record<AchievementLevel, number>;
};

export type RecommendedSubjectMatch = {
  recommendedSubject: RecommendedSubject;
  matchedSubject?: ElectiveSubject;
  bonus: number;
  status: "matched" | "missing";
};

export type GradeProfile = {
  curriculumVersion: CurriculumVersion;
  gradeScale: GradeScale;
  schoolGrades: Pick<GradeMap, "korean" | "math" | "english" | "social" | "science">;
  mockExamGrades: Pick<GradeMap, "korean" | "math" | "english" | "inquiry1" | "inquiry2" | "koreanHistory">;
  electiveSubjects: ElectiveSubject[];
  targetGrades: Partial<Record<Subject, number>>;
  weaknesses: Partial<Record<Subject, WeaknessType[]>>;
  interestTrack: Track;
};

export type University = {
  id: string;
  name: string;
  region: string;
  type: "national" | "private";
};

export type Department = {
  id: string;
  universityId: string;
  name: string;
  track: Track;
  baselineGrade: number;
  requiredSubjects: Subject[];
  weights: Partial<Record<Subject, number>>;
  recommendedSubjects: RecommendedSubject[];
  notes: string;
};

export type AdmissionChance = "안정" | "적정" | "소신" | "도전";

export type AnalysisResult = {
  department: Department;
  university: University;
  chance: AdmissionChance;
  probability: number;
  userScore: number;
  baseScore: number;
  electiveBonus: number;
  recommendedSubjectMatches: RecommendedSubjectMatch[];
  targetScore: number;
  gap: number;
};

export type StudyAdvice = {
  subject: Subject;
  currentGrade: number;
  targetGrade: number;
  priority: "높음" | "보통" | "유지";
  method: string;
};

export type CoachingSubjectPlan = {
  subject: Subject;
  label: string;
  currentGrade: number;
  targetGrade: number;
  priority: "높음" | "보통" | "유지";
  diagnosis: string;
  dailyRoutine: string[];
  weeklyRoutine: string[];
  weaknessActions: string[];
  examStrategy: string;
};

export type StudyCoachingResult = {
  prioritySubjects: CoachingSubjectPlan[];
  subjectPlans: CoachingSubjectPlan[];
  weeklyChecklist: string[];
  mockExamAdvice: string[];
  electiveAdvice: string[];
};

export type CommunityCategory =
  | "study-method"
  | "subject-question"
  | "resource"
  | "wrong-answer"
  | "exam-review"
  | "elective";

export type CommunityComment = {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
};

export type CommunityPost = {
  id: string;
  title: string;
  content: string;
  category: CommunityCategory;
  author: string;
  resourceUrl?: string;
  createdAt: string;
  comments: CommunityComment[];
};

export type ThemeName = "blue" | "green" | "purple" | "orange";

export type PlannerTask = {
  id: string;
  subject: string;
  title: string;
  minutes: number;
  completed: boolean;
};

export type DailyPlanner = {
  date: string;
  memo: string;
  tasks: PlannerTask[];
};

export type AiStudyAnalysis = {
  id: string;
  summary: string;
  createdAt: string;
};
