"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { setLocalAuth } from "@/lib/auth/local-auth";
import { createClient } from "@/lib/supabase/client";

export function AuthForm() {
  const router = useRouter();
  const supabase = createClient();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!supabase) {
      setLocalAuth(email);
      setMessage("로컬 데모 로그인으로 처리되었습니다.");
      router.push("/dashboard");
      return;
    }

    setIsLoading(true);
    setMessage("");

    const response =
      mode === "signin"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setIsLoading(false);

    if (response.error) {
      setMessage(response.error.message);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader>
        <CardTitle>{mode === "signin" ? "로그인" : "회원가입"}</CardTitle>
        <CardDescription>
          성적 프로필, AI 학습 분석, 커뮤니티 활동을 이어서 이용하세요.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!supabase && (
          <Alert className="mb-4 border-amber-200 bg-amber-50">
            <AlertTitle>로컬 데모 모드</AlertTitle>
            <AlertDescription>
              `.env.local`에 Supabase 키를 넣으면 실제 인증이 활성화됩니다.
            </AlertDescription>
          </Alert>
        )}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              type="email"
              placeholder="student@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              type="password"
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>
          {message && <p className="text-sm text-slate-600">{message}</p>}
          <Button className="w-full" disabled={isLoading} type="submit">
            {isLoading ? "처리 중..." : mode === "signin" ? "로그인" : "회원가입"}
          </Button>
        </form>
        <Button
          className="mt-3 w-full"
          variant="ghost"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
        >
          {mode === "signin" ? "계정이 없나요? 회원가입" : "이미 계정이 있나요? 로그인"}
        </Button>
      </CardContent>
    </Card>
  );
}
