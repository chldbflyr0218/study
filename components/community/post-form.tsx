"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthGate } from "@/components/auth/auth-gate";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { communityCategories } from "@/lib/community/categories";
import { addCommunityPost } from "@/lib/storage";
import type { CommunityCategory, CommunityPost } from "@/types/admission";

export function PostForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("익명");
  const [category, setCategory] = useState<CommunityCategory>("study-method");
  const [content, setContent] = useState("");
  const [resourceUrl, setResourceUrl] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const post: CommunityPost = {
      id: crypto.randomUUID(),
      title,
      author,
      category,
      content,
      resourceUrl: resourceUrl || undefined,
      createdAt: new Date().toISOString(),
      comments: [],
    };

    addCommunityPost(post);
    router.push(`/community/${post.id}`);
  }

  return (
    <AuthGate>
      <Card>
        <CardHeader>
          <CardTitle>커뮤니티 글쓰기</CardTitle>
          <CardDescription>공부법, 자료 링크, 질문을 공유할 수 있습니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">제목</Label>
              <Input id="title" value={title} onChange={(event) => setTitle(event.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="author">작성자</Label>
              <Input id="author" value={author} onChange={(event) => setAuthor(event.target.value)} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label>카테고리</Label>
            <Select value={category} onValueChange={(value) => setCategory(value as CommunityCategory)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {communityCategories.map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">내용</Label>
            <textarea
              id="content"
              className="min-h-40 w-full rounded-md border bg-white px-3 py-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="resource-url">자료 링크</Label>
            <Input
              id="resource-url"
              type="url"
              placeholder="https://..."
              value={resourceUrl}
              onChange={(event) => setResourceUrl(event.target.value)}
            />
          </div>

          <Button type="submit" size="lg">
            게시글 저장
          </Button>
          </form>
        </CardContent>
      </Card>
    </AuthGate>
  );
}
