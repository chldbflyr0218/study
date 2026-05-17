import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const gradeScale = [
  { grade: "1등급", range: "상위 약 10%", description: "최상위권 성취 구간" },
  { grade: "2등급", range: "누적 약 34%", description: "상위권 성취 구간" },
  { grade: "3등급", range: "누적 약 66%", description: "중간 성취 구간" },
  { grade: "4등급", range: "누적 약 90%", description: "기초 보완 필요 구간" },
  { grade: "5등급", range: "그 외 구간", description: "학습 루틴 재정비 필요 구간" },
];

export function GradeScaleGuide() {
  return (
    <Card className="border-blue-100 bg-blue-50/70">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle>2022 개정 5등급제 누적 비율 가이드</CardTitle>
          <Badge variant="secondary">성적 입력 전 확인</Badge>
        </div>
        <CardDescription>
          1등급이 가장 우수한 등급입니다. 입력한 등급은 5등급제 기준 분석에 사용됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 md:grid-cols-5">
          {gradeScale.map((item) => (
            <div className="rounded-lg border bg-white p-3" key={item.grade}>
              <p className="font-semibold text-blue-700">{item.grade}</p>
              <p className="mt-1 text-sm font-medium">{item.range}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{item.description}</p>
            </div>
          ))}
        </div>
        <Alert className="border-amber-200 bg-amber-50">
          <AlertTitle>주의</AlertTitle>
          <AlertDescription>
            누적 비율은 이해를 돕기 위한 가이드이며, 학교와 전형에 따라 해석이 달라질 수 있습니다.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
