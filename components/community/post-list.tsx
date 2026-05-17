"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AuthGate } from "@/components/auth/auth-gate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { communityCategoryLabels } from "@/lib/community/categories";
import { loadCommunityPosts } from "@/lib/storage";
import type { CommunityPost } from "@/types/admission";

export function PostList() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);

  useEffect(() => {
    queueMicrotask(() => setPosts(loadCommunityPosts()));
  }, []);

  return (
    <AuthGate>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">공부법 커뮤니티</h1>
            <p className="mt-2 text-slate-600">공부 방법, 오답 노트, 자료 링크를 함께 공유하세요.</p>
          </div>
          <Button asChild>
            <Link href="/community/new">글쓰기</Link>
          </Button>
        </div>

        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-xl">
                    <Link href={`/community/${post.id}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription>
                    {post.author} · {new Date(post.createdAt).toLocaleDateString("ko-KR")}
                  </CardDescription>
                </div>
                <Badge variant="secondary">{communityCategoryLabels[post.category]}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="line-clamp-2 text-sm leading-6 text-slate-600">{post.content}</p>
              <div className="flex flex-wrap gap-3 text-sm text-slate-500">
                <span>댓글 {post.comments.length}개</span>
                {post.resourceUrl && <span>자료 링크 있음</span>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </AuthGate>
  );
}
