import { PostDetail } from "@/components/community/post-detail";

type CommunityPostDetailPageProps = {
  params: Promise<{
    postId: string;
  }>;
};

export default async function CommunityPostDetailPage({ params }: CommunityPostDetailPageProps) {
  const { postId } = await params;

  return <PostDetail postId={postId} />;
}
