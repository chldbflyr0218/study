import { StudyCoachingResults } from "@/components/coaching/study-coaching-results";

export default function CoachingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">학습 코칭</p>
        <h1 className="mt-2 text-3xl font-bold">성적을 올리기 위한 공부 방법</h1>
        <p className="mt-2 text-slate-600">
          5등급제 성적, 목표 등급, 취약 유형을 바탕으로 과목별 공부 루틴을 제안합니다.
        </p>
      </div>
      <StudyCoachingResults />
    </div>
  );
}
