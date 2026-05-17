"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { AchievementLevel, ElectiveSubject, ElectiveSubjectType } from "@/types/admission";

type ElectiveSubjectFormProps = {
  subjects: ElectiveSubject[];
  onChange: (subjects: ElectiveSubject[]) => void;
};

function createElectiveSubject(): ElectiveSubject {
  const id = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : String(Date.now());

  return {
    id,
    name: "",
    type: "general",
    achievement: "A",
    credits: 3,
    semester: "2학년 1학기",
  };
}

export function ElectiveSubjectForm({ subjects, onChange }: ElectiveSubjectFormProps) {
  function updateSubject(id: string, patch: Partial<ElectiveSubject>) {
    onChange(subjects.map((subject) => (subject.id === id ? { ...subject, ...patch } : subject)));
  }

  function removeSubject(id: string) {
    onChange(subjects.filter((subject) => subject.id !== id));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>선택 과목 성취도</CardTitle>
        <CardDescription>
          대학 권장 이수 과목과 매칭되면 성취도와 이수 단위/학점에 따라 가산점이 반영됩니다.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {subjects.length === 0 && (
          <div className="rounded-lg border border-dashed p-4 text-sm text-slate-500">
            아직 입력한 선택 과목이 없습니다. 과목을 추가해 권장 이수 과목 가산점을 확인하세요.
          </div>
        )}

        {subjects.map((subject, index) => (
          <div className="rounded-xl border p-4" key={subject.id}>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="font-semibold">선택 과목 {index + 1}</p>
              <Button type="button" variant="ghost" onClick={() => removeSubject(subject.id)}>
                삭제
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-5">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor={`elective-name-${subject.id}`}>과목명</Label>
                <Input
                  id={`elective-name-${subject.id}`}
                  placeholder="예: 미적분"
                  value={subject.name}
                  onChange={(event) => updateSubject(subject.id, { name: event.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>과목 유형</Label>
                <Select
                  value={subject.type}
                  onValueChange={(value) =>
                    updateSubject(subject.id, { type: value as ElectiveSubjectType })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="general">일반 선택</SelectItem>
                    <SelectItem value="career">진로 선택</SelectItem>
                    <SelectItem value="convergence">융합 선택</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>성취도</Label>
                <Select
                  value={subject.achievement}
                  onValueChange={(value) =>
                    updateSubject(subject.id, { achievement: value as AchievementLevel })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A">A</SelectItem>
                    <SelectItem value="B">B</SelectItem>
                    <SelectItem value="C">C</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor={`elective-credits-${subject.id}`}>이수 단위/학점</Label>
                <Input
                  id={`elective-credits-${subject.id}`}
                  min={1}
                  max={6}
                  type="number"
                  value={subject.credits}
                  onChange={(event) =>
                    updateSubject(subject.id, {
                      credits: Math.min(6, Math.max(1, Number(event.target.value) || 1)),
                    })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor={`elective-semester-${subject.id}`}>이수 학기</Label>
                <Input
                  id={`elective-semester-${subject.id}`}
                  placeholder="예: 2학년 1학기"
                  value={subject.semester}
                  onChange={(event) => updateSubject(subject.id, { semester: event.target.value })}
                />
              </div>
            </div>
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          onClick={() => onChange([...subjects, createElectiveSubject()])}
        >
          과목 추가
        </Button>
      </CardContent>
    </Card>
  );
}
