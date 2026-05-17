import { GradeForm } from "@/components/forms/grade-form";

export default function GradesPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">1단계</p>
        <h1 className="mt-2 text-3xl font-bold">성적 입력</h1>
        <p className="mt-2 text-slate-600">
          2022 개정 5등급제 내신, 목표 등급, 취약 유형을 입력하면 과목별 공부 방법을 분석합니다.
        </p>
      </div>
      <GradeForm />
    </div>
  );
}
