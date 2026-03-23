"use client";

import Link from "next/link";
import { useState } from "react";
import { api } from "~/trpc/react";

export function ListPost() {
  const { data, isLoading } = api.post.list.useQuery();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="flex flex-col gap-1.5">
      <CreatePost />
      {data?.map((p) => (
        <Link href={`/p/${p.id}`} key={p.id}>
          <Post id={p.id} name={p.name} />
        </Link>
      ))}
    </div>
  );
}

function Post({ id, name }: { id: number; name: string | null }) {
  const utils = api.useUtils();
  const { mutate: deletePost, isPending } = api.post.delete.useMutation({
    async onSuccess() {
      await utils.post.list.invalidate();
    },
  });

  return (
    <div className="flex h-14 items-center justify-between rounded-2xl border border-gray-200 px-3 font-semibold text-lg">
      {name}

      <button
        className="h-9 rounded-md bg-red-600 px-4 text-sm text-white"
        onClick={() => deletePost({ id })}
        type="button"
      >
        {isPending ? "Deleting..." : "Delete"}
      </button>
    </div>
  );
}

export function CreatePost() {
  const [name, setName] = useState("");
  const utils = api.useUtils();
  const { mutate: createPost, isPending } = api.post.create.useMutation({
    async onSuccess() {
      await utils.post.list.invalidate();
      setName("");
    },
  });

  return (
    <div className="mb-4 flex gap-2.5">
      <input
        className="w-full rounded-md border border-gray-300 px-4"
        onChange={(e) => setName(e.target.value)}
        placeholder="New post.."
        value={name}
      />
      <button
        className="h-9 rounded-md bg-gray-900 px-4 text-sm text-white"
        onClick={() => createPost({ name })}
        type="button"
      >
        {isPending ? "Creating..." : "Create"}
      </button>
    </div>
  );
}
