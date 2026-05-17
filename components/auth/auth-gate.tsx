"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLocalAuth } from "@/lib/auth/local-auth";
import { createClient } from "@/lib/supabase/client";

type AuthGateProps = {
  children: React.ReactNode;
};

export function AuthGate({ children }: AuthGateProps) {
  const [status, setStatus] = useState<"checking" | "authed" | "guest">("checking");

  useEffect(() => {
    let mounted = true;

    async function checkAuth() {
      const supabase = createClient();

      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (mounted) setStatus(user ? "authed" : "guest");
        return;
      }

      if (mounted) setStatus(getLocalAuth() ? "authed" : "guest");
    }

    void checkAuth();

    return () => {
      mounted = false;
    };
  }, []);

  if (status === "checking") {
    return <p className="text-sm text-slate-500">로그인 상태를 확인하는 중입니다...</p>;
  }

  if (status === "guest") {
    return (
      <Card className="mx-auto max-w-xl">
        <CardHeader>
          <CardTitle>로그인이 필요합니다</CardTitle>
          <CardDescription>
            커뮤니티는 로그인한 사용자만 이용할 수 있습니다. 로그인 후 공부 방법과 자료를 공유해보세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/auth">로그인하러 가기</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return children;
}
