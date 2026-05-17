"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createStudyCoaching } from "@/lib/coaching/rules";
import { loadAiStudyAnalysis, loadGradeProfile } from "@/lib/storage";
import { defaultGradeProfile } from "@/lib/admissions/score";
import type { AiStudyAnalysis, CoachingSubjectPlan, GradeProfile } from "@/types/admission";

function priorityVariant(priority: CoachingSubjectPlan["priority"]) {
  if (priority === "높음") return "danger";
  if (priority === "보통") return "warning";
  return "success";
}

export function StudyCoachingResults() {
  const [profile, setProfile] = useState<GradeProfile>(defaultGradeProfile);
  const [aiAnalysis, setAiAnalysis] = useState<AiStudyAnalysis | null>(null);

  useEffect(() => {
    queueMicrotask(() => {
      const saved = loadGradeProfile();
      if (saved) setProfile(saved);
      setAiAnalysis(loadAiStudyAnalysis());
    });
  }, []);

  const coaching = useMemo(() => createStudyCoaching(profile), [profile]);

  return (
    <div className="space-y-6">
      {aiAnalysis && (
        <Card className="border-purple-200 bg-purple-50/70">
          <CardHeader>
            <CardTitle>Gemini AI 분석 결과</CardTitle>
            <CardDescription>
              {new Date(aiAnalysis.createdAt).toLocaleString("ko-KR")}에 생성된 개인화 분석입니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-wrap rounded-xl bg-white p-4 text-sm leading-7 text-slate-700">
              {aiAnalysis.summary}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-blue-100 bg-blue-50/70">
        <CardHeader>
          <CardTitle>우선 개선 과목</CardTitle>
          <CardDescription>현재 등급, 목표 등급, 취약 유형을 기준으로 먼저 올릴 과목을 정했습니다.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {coaching.prioritySubjects.map((plan) => (
            <div className="rounded-xl border bg-white p-4" key={plan.subject}>
              <div className="flex items-center justify-between gap-2">
                <p className="font-semibold">{plan.label}</p>
                <Badge variant={priorityVariant(plan.priority)}>{plan.priority}</Badge>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                현재 {plan.currentGrade}등급 → 목표 {plan.targetGrade}등급
              </p>
              <p className="mt-3 text-sm leading-6 text-slate-700">{plan.diagnosis}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <section className="grid gap-6 lg:grid-cols-2">
        {coaching.subjectPlans.map((plan) => (
          <Card key={plan.subject}>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>{plan.label} 공부 방법</CardTitle>
                <Badge variant={priorityVariant(plan.priority)}>{plan.priority}</Badge>
              </div>
              <CardDescription>
                현재 {plan.currentGrade}등급에서 목표 {plan.targetGrade}등급으로 가기 위한 루틴입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm leading-6">
              <p className="rounded-lg bg-slate-50 p-3 text-slate-700">{plan.diagnosis}</p>
              <div>
                <p className="font-semibold">매일 루틴</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                  {plan.dailyRoutine.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold">주간 루틴</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                  {plan.weeklyRoutine.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-semibold">취약 유형 보완</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">
                  {plan.weaknessActions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <p className="rounded-lg border p-3 text-slate-700">{plan.examStrategy}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>이번 주 체크리스트</CardTitle>
            <CardDescription>처음에는 완벽함보다 반복 가능한 루틴이 중요합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-700">
              {coaching.weeklyChecklist.map((item) => (
                <li className="rounded-lg border p-3" key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>모의고사 공부 방법</CardTitle>
            <CardDescription>국어, 수학, 영어, 한국사, 탐구 등급을 바탕으로 제안합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-slate-700">
              {coaching.mockExamAdvice.map((item) => (
                <li className="rounded-lg border p-3" key={item}>{item}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>선택 과목 공부 방법</CardTitle>
          <CardDescription>성취도, 이수 학기, 이수 학점을 바탕으로 수행평가와 세특 연결까지 제안합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-slate-700">
            {coaching.electiveAdvice.map((item) => (
              <li className="rounded-lg border p-3" key={item}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href="/grades">성적 다시 입력</Link>
        </Button>
        <Button asChild>
          <Link href="/community">공부법 커뮤니티 보기</Link>
        </Button>
      </div>
    </div>
  );
}
