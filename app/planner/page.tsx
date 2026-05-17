import { DailyPlannerComponent } from "@/components/planner/daily-planner";

export default function PlannerPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">데일리 플래너</p>
        <h1 className="mt-2 text-3xl font-bold">매일 쓰는 스터디 플래너</h1>
        <p className="mt-2 text-slate-600">
          오늘 공부할 과목, 예상 시간, 완료 여부를 기록하고 하루 공부 흐름을 관리하세요.
        </p>
      </div>
      <DailyPlannerComponent />
    </div>
  );
}
