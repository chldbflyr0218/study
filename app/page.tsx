import Link from "next/link";
import { ArrowRight, BookOpen, CalendarCheck, MessageSquare, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    title: "5등급제 성적 입력",
    description: "과목별 현재 등급, 목표 등급, 취약 유형을 입력해 학습 코칭을 시작합니다.",
    icon: BookOpen,
  },
  {
    title: "상세 공부법",
    description: "과목과 등급별로 매일 루틴, 주간 루틴, 오답 관리법을 제공합니다.",
    icon: Target,
  },
  {
    title: "공부 자료 커뮤니티",
    description: "이용자들이 공부 방법, 오답 노트, 자료 링크를 공유할 수 있습니다.",
    icon: MessageSquare,
  },
  {
    title: "데일리 플래너",
    description: "매일 할 일을 적고 완료 체크를 하며 공부 흐름을 관리합니다.",
    icon: CalendarCheck,
  },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <Badge variant="secondary">2022 개정 5등급제 학습 코칭</Badge>
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
              지금 등급에서 다음 등급으로 가는 공부법을 찾으세요.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-slate-600">
              스터디는 5등급제 성적과 취약 유형을 바탕으로 과목별 공부 루틴을 제안하고, 학생들이 공부 방법과 자료를 공유하는 프로토타입입니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/grades">
                공부법 분석 시작 <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/community">커뮤니티 보기</Link>
            </Button>
          </div>
        </div>

        <Card className="border-blue-100 bg-white/90 shadow-lg">
          <CardHeader>
            <CardTitle>예상 코칭 결과</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-xl bg-blue-50 p-4">
              <p className="text-sm text-blue-700">수학 3등급 → 2등급 목표</p>
              <p className="mt-2 text-3xl font-bold">개념 복구 우선</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border p-3">
                <p className="text-slate-500">우선 과목</p>
                <p className="font-semibold">수학, 과학</p>
              </div>
              <div className="rounded-lg border p-3">
                <p className="text-slate-500">오늘 루틴</p>
                <p className="font-semibold">오답 재풀이</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="h-8 w-8 text-blue-600" />
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-6 text-slate-600">{feature.description}</CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
