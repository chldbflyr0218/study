"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loadPlanner, savePlanner } from "@/lib/storage";
import type { DailyPlanner, PlannerTask } from "@/types/admission";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function createTask(): PlannerTask {
  return {
    id: crypto.randomUUID(),
    subject: "국어",
    title: "",
    minutes: 30,
    completed: false,
  };
}

export function DailyPlannerComponent() {
  const [date, setDate] = useState(today());
  const [planner, setPlanner] = useState<DailyPlanner>(() => ({
    date: today(),
    memo: "",
    tasks: [],
  }));

  useEffect(() => {
    queueMicrotask(() => setPlanner(loadPlanner(date)));
  }, [date]);

  const completedCount = useMemo(
    () => planner.tasks.filter((task) => task.completed).length,
    [planner.tasks],
  );

  function updatePlanner(nextPlanner: DailyPlanner) {
    setPlanner(nextPlanner);
    savePlanner(nextPlanner);
  }

  function updateTask(id: string, patch: Partial<PlannerTask>) {
    updatePlanner({
      ...planner,
      tasks: planner.tasks.map((task) => (task.id === id ? { ...task, ...patch } : task)),
    });
  }

  function removeTask(id: string) {
    updatePlanner({ ...planner, tasks: planner.tasks.filter((task) => task.id !== id) });
  }

  return (
    <div className="space-y-6">
      <Card className="border-blue-100 bg-blue-50/70">
        <CardHeader>
          <CardTitle>오늘의 스터디 플래너</CardTitle>
          <CardDescription>
            날짜별로 공부할 과목과 시간을 적고 완료 여부를 체크하세요.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-[220px_1fr]">
          <div className="space-y-2">
            <Label htmlFor="planner-date">날짜</Label>
            <Input id="planner-date" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </div>
          <div className="rounded-lg bg-white p-4">
            <p className="text-sm text-slate-500">완료 현황</p>
            <p className="mt-1 text-2xl font-bold">
              {completedCount}/{planner.tasks.length}개 완료
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>공부 할 일</CardTitle>
          <CardDescription>과목, 내용, 예상 시간을 자유롭게 수정할 수 있습니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {planner.tasks.map((task) => (
            <div className="grid gap-3 rounded-xl border p-4 md:grid-cols-[120px_1fr_120px_auto_auto]" key={task.id}>
              <Input
                aria-label="과목"
                value={task.subject}
                onChange={(event) => updateTask(task.id, { subject: event.target.value })}
              />
              <Input
                aria-label="공부 내용"
                placeholder="예: 수학 오답 5문항 재풀이"
                value={task.title}
                onChange={(event) => updateTask(task.id, { title: event.target.value })}
              />
              <Input
                aria-label="예상 시간"
                min={5}
                type="number"
                value={task.minutes}
                onChange={(event) => updateTask(task.id, { minutes: Number(event.target.value) || 0 })}
              />
              <Button
                type="button"
                variant={task.completed ? "default" : "outline"}
                onClick={() => updateTask(task.id, { completed: !task.completed })}
              >
                {task.completed ? "완료" : "체크"}
              </Button>
              <Button type="button" variant="ghost" onClick={() => removeTask(task.id)}>
                삭제
              </Button>
            </div>
          ))}

          <Button
            type="button"
            variant="outline"
            onClick={() => updatePlanner({ ...planner, tasks: [...planner.tasks, createTask()] })}
          >
            할 일 추가
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>오늘의 메모</CardTitle>
          <CardDescription>공부하면서 느낀 점이나 내일 보완할 점을 적어두세요.</CardDescription>
        </CardHeader>
        <CardContent>
          <textarea
            className="min-h-32 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
            value={planner.memo}
            onChange={(event) => updatePlanner({ ...planner, memo: event.target.value })}
            placeholder="예: 영어 단어 복습이 부족했음. 내일은 등교 전 20분 추가."
          />
        </CardContent>
      </Card>
    </div>
  );
}
