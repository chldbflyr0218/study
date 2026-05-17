import type {
  AiStudyAnalysis,
  CommunityComment,
  CommunityPost,
  DailyPlanner,
  GradeProfile,
} from "@/types/admission";

export const gradeProfileStorageKey = "study-grade-profile";
export const searchStorageKey = "study-target";
export const communityPostsStorageKey = "study-community-posts";
export const plannerStorageKey = "study-daily-planners";
export const aiStudyAnalysisStorageKey = "study-ai-analysis";

export type SearchTarget = {
  universityName: string;
  departmentName: string;
};

export function saveGradeProfile(profile: GradeProfile) {
  localStorage.setItem(gradeProfileStorageKey, JSON.stringify(profile));
}

export function normalizeGradeProfile(profile: Partial<GradeProfile>): GradeProfile {
  return {
    curriculumVersion: "2022_REVISED",
    gradeScale: "FIVE_LEVEL",
    schoolGrades: {
      korean: profile.schoolGrades?.korean ?? 2,
      math: profile.schoolGrades?.math ?? 2,
      english: profile.schoolGrades?.english ?? 2,
      social: profile.schoolGrades?.social ?? 3,
      science: profile.schoolGrades?.science ?? 2,
    },
    mockExamGrades: {
      korean: profile.mockExamGrades?.korean ?? 2,
      math: profile.mockExamGrades?.math ?? 3,
      english: profile.mockExamGrades?.english ?? 2,
      koreanHistory: profile.mockExamGrades?.koreanHistory ?? 3,
      inquiry1: profile.mockExamGrades?.inquiry1 ?? 3,
      inquiry2: profile.mockExamGrades?.inquiry2 ?? 2,
    },
    electiveSubjects: profile.electiveSubjects ?? [],
    targetGrades: {
      korean: profile.targetGrades?.korean ?? Math.max(1, (profile.schoolGrades?.korean ?? 2) - 1),
      math: profile.targetGrades?.math ?? Math.max(1, (profile.schoolGrades?.math ?? 2) - 1),
      english: profile.targetGrades?.english ?? Math.max(1, (profile.schoolGrades?.english ?? 2) - 1),
    },
    weaknesses: profile.weaknesses ?? {},
    interestTrack: profile.interestTrack ?? "engineering",
  };
}

export function loadGradeProfile() {
  const value = localStorage.getItem(gradeProfileStorageKey);
  return value ? normalizeGradeProfile(JSON.parse(value) as Partial<GradeProfile>) : null;
}

export function saveSearchTarget(target: SearchTarget) {
  localStorage.setItem(searchStorageKey, JSON.stringify(target));
}

export function loadSearchTarget() {
  const value = localStorage.getItem(searchStorageKey);
  return value ? (JSON.parse(value) as SearchTarget) : null;
}

export function loadCommunityPosts(): CommunityPost[] {
  const value = localStorage.getItem(communityPostsStorageKey);
  if (value) return JSON.parse(value) as CommunityPost[];

  return [
    {
      id: "sample-1",
      title: "수학 오답노트는 유형별로 나누니까 효과가 컸어요",
      content:
        "계산 실수, 개념 부족, 문제 해석 실수로 색을 다르게 표시했습니다. 같은 유형을 3번 연속 맞힐 때까지 다시 풀었습니다.",
      category: "study-method",
      author: "예비고3",
      resourceUrl: "https://example.com/math-note-template",
      createdAt: new Date().toISOString(),
      comments: [
        {
          id: "sample-comment-1",
          postId: "sample-1",
          author: "수학집중",
          content: "계산 실수 색깔 분류 아이디어 좋아요. 저도 적용해볼게요.",
          createdAt: new Date().toISOString(),
        },
      ],
    },
  ];
}

export function saveCommunityPosts(posts: CommunityPost[]) {
  localStorage.setItem(communityPostsStorageKey, JSON.stringify(posts));
}

export function addCommunityPost(post: CommunityPost) {
  const posts = loadCommunityPosts();
  saveCommunityPosts([post, ...posts]);
}

export function addCommunityComment(postId: string, comment: CommunityComment) {
  const posts = loadCommunityPosts();
  saveCommunityPosts(
    posts.map((post) =>
      post.id === postId ? { ...post, comments: [...post.comments, comment] } : post,
    ),
  );
}

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export function loadPlanners(): DailyPlanner[] {
  const value = localStorage.getItem(plannerStorageKey);
  return value ? (JSON.parse(value) as DailyPlanner[]) : [];
}

export function loadPlanner(date = getToday()): DailyPlanner {
  const planners = loadPlanners();
  const planner = planners.find((item) => item.date === date);

  return (
    planner ?? {
      date,
      memo: "",
      tasks: [
        { id: "default-1", subject: "국어", title: "비문학 2지문 구조 표시", minutes: 30, completed: false },
        { id: "default-2", subject: "수학", title: "오답 5문항 재풀이", minutes: 40, completed: false },
        { id: "default-3", subject: "영어", title: "단어 30개 누적 복습", minutes: 20, completed: false },
      ],
    }
  );
}

export function savePlanner(planner: DailyPlanner) {
  const others = loadPlanners().filter((item) => item.date !== planner.date);
  localStorage.setItem(plannerStorageKey, JSON.stringify([planner, ...others]));
}

export function saveAiStudyAnalysis(analysis: AiStudyAnalysis) {
  localStorage.setItem(aiStudyAnalysisStorageKey, JSON.stringify(analysis));
}

export function loadAiStudyAnalysis() {
  const value = localStorage.getItem(aiStudyAnalysisStorageKey);
  return value ? (JSON.parse(value) as AiStudyAnalysis) : null;
}
