"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ElectiveSubjectForm } from "@/components/grades/elective-subject-form";
import { GradeScaleGuide } from "@/components/grades/grade-scale-guide";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { defaultGradeProfile } from "@/lib/admissions/score";
import { subjectLabels, weaknessLabels } from "@/lib/coaching/subjects";
import { loadGradeProfile, saveAiStudyAnalysis, saveGradeProfile } from "@/lib/storage";
import type { GradeProfile, Subject, Track, WeaknessType } from "@/types/admission";

const schoolSubjects: [keyof GradeProfile["schoolGrades"], string][] = [
  ["korean", "국어 내신"],
  ["math", "수학 내신"],
  ["english", "영어 내신"],
];

const weaknessOptions = Object.entries(weaknessLabels) as [WeaknessType, string][];

const mockSubjects: [keyof GradeProfile["mockExamGrades"], string][] = [
  ["korean", "국어 모의고사"],
  ["math", "수학 모의고사"],
  ["english", "영어 모의고사"],
  ["koreanHistory", "한국사 모의고사"],
  ["inquiry1", "탐구1"],
  ["inquiry2", "탐구2"],
];

function normalizeGrade(value: string, max = 5) {
  const grade = Number(value);
  if (Number.isNaN(grade)) return 5;
  return Math.min(max, Math.max(1, grade));
}

export function GradeForm() {
  const router = useRouter();
  const [profile, setProfile] = useState<GradeProfile>(defaultGradeProfile);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    queueMicrotask(() => {
      const saved = loadGradeProfile();
      if (saved) setProfile(saved);
    });
  }, []);

  function updateSchoolGrade(subject: Subject, value: string) {
    setProfile((current) => ({
      ...current,
      schoolGrades: { ...current.schoolGrades, [subject]: normalizeGrade(value) },
    }));
  }

  function updateMockGrade(subject: Subject, value: string) {
    setProfile((current) => ({
      ...current,
      mockExamGrades: { ...current.mockExamGrades, [subject]: normalizeGrade(value, 9) },
    }));
  }

  function updateTargetGrade(subject: Subject, value: string) {
    setProfile((current) => ({
      ...current,
      targetGrades: { ...current.targetGrades, [subject]: normalizeGrade(value) },
    }));
  }

  function toggleWeakness(subject: Subject, weakness: WeaknessType) {
    setProfile((current) => {
      const currentWeaknesses = current.weaknesses[subject] ?? [];
      const nextWeaknesses = currentWeaknesses.includes(weakness)
        ? currentWeaknesses.filter((item) => item !== weakness)
        : [...currentWeaknesses, weakness];

      return {
        ...current,
        weaknesses: { ...current.weaknesses, [subject]: nextWeaknesses },
      };
    });
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveGradeProfile(profile);
    router.push("/coaching");
  }

  async function handleAiAnalysis() {
    setIsAiAnalyzing(true);
    setAiError("");
    saveGradeProfile(profile);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ profile }),
      });
      const data = (await response.json()) as { summary?: string; error?: string };

      if (!response.ok || !data.summary) {
        throw new Error(data.error ?? "AI 분석에 실패했습니다.");
      }

      saveAiStudyAnalysis({
        id: crypto.randomUUID(),
        summary: data.summary,
        createdAt: new Date().toISOString(),
      });
      router.push("/coaching?source=ai");
    } catch (error) {
      setAiError(error instanceof Error ? error.message : "AI 분석 중 오류가 발생했습니다.");
    } finally {
      setIsAiAnalyzing(false);
    }
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <GradeScaleGuide />

      <Card>
        <CardHeader>
          <CardTitle>내신 성적</CardTitle>
          <CardDescription>
            2022 개정 5등급제 기준입니다. 공통과목인 국어/수학/영어만 입력합니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {schoolSubjects.map(([subject, label]) => (
            <div className="space-y-2" key={subject}>
              <Label htmlFor={`school-${subject}`}>{label}</Label>
              <Input
                id={`school-${subject}`}
                max={5}
                min={1}
                type="number"
                value={profile.schoolGrades[subject]}
                onChange={(event) => updateSchoolGrade(subject, event.target.value)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>모의고사 성적</CardTitle>
          <CardDescription>
            최근 모의고사 기준 등급을 입력하세요. 결과에서는 내신 5등급제와 구분해 활용합니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          {mockSubjects.map(([subject, label]) => (
            <div className="space-y-2" key={subject}>
              <Label htmlFor={`mock-${subject}`}>{label}</Label>
              <Input
                id={`mock-${subject}`}
                max={9}
                min={1}
                type="number"
                value={profile.mockExamGrades[subject]}
                onChange={(event) => updateMockGrade(subject, event.target.value)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <ElectiveSubjectForm
        subjects={profile.electiveSubjects}
        onChange={(electiveSubjects) => setProfile({ ...profile, electiveSubjects })}
      />

      <Card>
        <CardHeader>
          <CardTitle>목표 등급과 취약 유형</CardTitle>
          <CardDescription>
            과목별 목표 등급과 취약 유형을 선택하면 공부 방법이 더 구체적으로 나옵니다.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {schoolSubjects.map(([subject]) => (
            <div className="rounded-xl border p-4" key={subject}>
              <div className="grid gap-4 md:grid-cols-[180px_1fr]">
                <div className="space-y-2">
                  <Label htmlFor={`target-${subject}`}>{subjectLabels[subject]} 목표 등급</Label>
                  <Input
                    id={`target-${subject}`}
                    max={5}
                    min={1}
                    type="number"
                    value={profile.targetGrades[subject] ?? Math.max(1, profile.schoolGrades[subject] - 1)}
                    onChange={(event) => updateTargetGrade(subject, event.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>취약 유형</Label>
                  <div className="flex flex-wrap gap-2">
                    {weaknessOptions.map(([weakness, label]) => {
                      const selected = profile.weaknesses[subject]?.includes(weakness) ?? false;
                      return (
                        <Button
                          key={weakness}
                          type="button"
                          size="sm"
                          variant={selected ? "default" : "outline"}
                          onClick={() => toggleWeakness(subject, weakness)}
                        >
                          {label}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>관심 계열</CardTitle>
          <CardDescription>선택 과목과 학습 조언의 방향을 맞추는 데 사용합니다.</CardDescription>
        </CardHeader>
        <CardContent className="max-w-sm">
          <Select
            value={profile.interestTrack}
            onValueChange={(value) => setProfile({ ...profile, interestTrack: value as Track })}
          >
            <SelectTrigger>
              <SelectValue placeholder="관심 계열 선택" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="engineering">공학</SelectItem>
              <SelectItem value="humanities">인문</SelectItem>
              <SelectItem value="business">상경</SelectItem>
              <SelectItem value="education">교육</SelectItem>
              <SelectItem value="medical">보건/의료</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {aiError && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
          {aiError}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <Button size="lg" type="submit">
          저장하고 규칙 기반 분석하기
        </Button>
        <Button
          size="lg"
          type="button"
          variant="secondary"
          disabled={isAiAnalyzing}
          onClick={handleAiAnalysis}
        >
          {isAiAnalyzing ? "AI 분석 중..." : "AI로 분석하기"}
        </Button>
      </div>
    </form>
  );
}
