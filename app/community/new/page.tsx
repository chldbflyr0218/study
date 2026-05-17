import { PostForm } from "@/components/community/post-form";

export default function NewCommunityPostPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-700">커뮤니티</p>
        <h1 className="mt-2 text-3xl font-bold">공부법과 자료 공유</h1>
      </div>
      <PostForm />
    </div>
  );
}
