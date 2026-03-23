"use client";

import { useParams } from "next/navigation";
import { api } from "~/trpc/react";

export default function Page() {
  const { postId } = useParams<{ postId: string }>();

  const {
    data: post,
    isError,
    error,
    isLoading,
  } = api.post.getById.useQuery({ id: parseInt(postId) });

  if (isLoading) return <div>Loading...</div>;

  if (isError)
    return <div className="text-3xl text-orange-500">{error?.message}</div>;

  return <div className="text-center font-bold text-6xl">{post?.name}</div>;
}
