"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AuthGate } from "@/components/auth/auth-gate";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { communityCategoryLabels } from "@/lib/community/categories";
import { addCommunityComment, loadCommunityPosts } from "@/lib/storage";
import type { CommunityPost } from "@/types/admission";

type PostDetailProps = {
  postId: string;
};

export function PostDetail({ postId }: PostDetailProps) {
  const [post, setPost] = useState<CommunityPost | null>(null);
  const [author, setAuthor] = useState("익명");
  const [content, setContent] = useState("");

  useEffect(() => {
    queueMicrotask(() => {
      setPost(loadCommunityPosts().find((item) => item.id === postId) ?? null);
    });
  }, [postId]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const comment = {
      id: crypto.randomUUID(),
      postId,
      author,
      content,
      createdAt: new Date().toISOString(),
    };
    addCommunityComment(postId, comment);
    setPost(loadCommunityPosts().find((item) => item.id === postId) ?? null);
    setContent("");
  }

  if (!post) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>게시글을 찾을 수 없습니다</CardTitle>
          <CardDescription>로컬 저장소에 없는 글입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/community">목록으로</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <AuthGate>
      <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <CardTitle>{post.title}</CardTitle>
              <CardDescription>
                {post.author} · {new Date(post.createdAt).toLocaleString("ko-KR")}
              </CardDescription>
            </div>
            <Badge variant="secondary">{communityCategoryLabels[post.category]}</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">{post.content}</p>
          {post.resourceUrl && (
            <a
              className="inline-flex rounded-md border px-3 py-2 text-sm text-blue-700"
              href={post.resourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              공유 자료 열기
            </a>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>댓글 {post.comments.length}개</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {post.comments.map((comment) => (
            <div className="rounded-lg border p-3" key={comment.id}>
              <p className="text-sm font-semibold">{comment.author}</p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{comment.content}</p>
            </div>
          ))}

          <form className="space-y-3" onSubmit={handleSubmit}>
            <div className="grid gap-3 md:grid-cols-[180px_1fr]">
              <div className="space-y-2">
                <Label htmlFor="comment-author">작성자</Label>
                <Input id="comment-author" value={author} onChange={(event) => setAuthor(event.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="comment-content">댓글</Label>
                <Input
                  id="comment-content"
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit">댓글 작성</Button>
          </form>
        </CardContent>
      </Card>
      </div>
    </AuthGate>
  );
}
