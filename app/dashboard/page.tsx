import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { hasSupabaseEnv } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-blue-700">대시보드</p>
          <h1 className="mt-2 text-3xl font-bold">나의 학습 코칭 홈</h1>
        </div>
        <Badge variant={user ? "success" : "secondary"}>
          {user ? "Supabase 로그인" : "로컬 데모"}
        </Badge>
      </div>

      {!hasSupabaseEnv() && (
        <Card className="border-amber-200 bg-amber-50">
          <CardHeader>
            <CardTitle>Supabase 연결 전입니다</CardTitle>
            <CardDescription>
              `.env.local`에 Supabase URL과 anon key를 넣으면 실제 로그인과 DB 저장 흐름을 확장할 수 있습니다.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <section className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardTitle>성적 프로필</CardTitle>
            <CardDescription>5등급제 성적, 목표 등급, 취약 유형 입력</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/grades">성적 입력하기</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>학습 코칭</CardTitle>
            <CardDescription>과목별 공부법과 주간 루틴 확인</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/coaching">코칭 보기</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>커뮤니티</CardTitle>
            <CardDescription>공부 방법과 자료 링크 공유</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/community">커뮤니티 보기</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>스터디 플래너</CardTitle>
            <CardDescription>매일 공부할 일과 완료 체크</CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full" variant="outline">
              <Link href="/planner">플래너 쓰기</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
