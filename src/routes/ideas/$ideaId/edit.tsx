import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import React, { useState } from "react";
import {
  queryOptions,
  useSuspenseQuery,
  useMutation,
} from "@tanstack/react-query";
import { fetchIdea, updateIdea } from "#/api/ideas";
import { MoveLeft } from "lucide-react";

const ideaQueryOptions = (ideaId: string) =>
  queryOptions({
    queryKey: ["idea", ideaId],
    queryFn: () => fetchIdea(ideaId),
  });

export const Route = createFileRoute("/ideas/$ideaId/edit")({
  component: IdeaEditPage,
  loader: async ({ params, context: { queryClient } }) => {
    return queryClient.ensureQueryData(ideaQueryOptions(params.ideaId));
  },
});

function IdeaEditPage() {
  const { ideaId } = Route.useParams();
  const navigate = useNavigate();
  const { data: idea } = useSuspenseQuery(ideaQueryOptions(ideaId));

  const [title, setTitle] = useState(idea.title);
  const [summary, setSummary] = useState(idea.summary);
  const [description, setDescription] = useState(idea.description);
  const [createdAt, setCreatedAt] = useState(idea.createdAt);
  const [editedAt, setEditedAt] = useState(idea.createdAt);
  const [tagsInput, setTagsInput] = useState(idea.tags.join(", "));

  const { mutateAsync, isPending } = useMutation({
    mutationFn: () =>
      updateIdea(ideaId, {
        title,
        summary,
        description,
        tags: tagsInput
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        createdAt,
        editedAt,
      }),

    onSuccess: () => {
      navigate({
        to: "/ideas/$ideaId",
        params: { ideaId },
      });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreatedAt(idea.createdAt || new Date().toISOString());
    setEditedAt(
      new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    );
    await mutateAsync();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4 ">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-700 to-blue-500 bg-clip-text text-transparent">
          Edit Idea
        </h1>
        <Link
          to="/ideas/$ideaId"
          params={{ ideaId }}
          className="text-sm text-red-600 hover:underline "
        >
          <MoveLeft className="inline" /> Back to Idea
        </Link>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="title"
            className="block text-gray-700 font-semibold mb-1.5"
          >
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            disabled={isPending}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400"
            placeholder="Enter idea title"
          />
        </div>

        <div>
          <label
            htmlFor="summary"
            className="block text-gray-700 font-semibold mb-1.5"
          >
            Summary
          </label>
          <input
            id="summary"
            type="text"
            value={summary}
            disabled={isPending}
            onChange={(e) => setSummary(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400"
            placeholder="Enter idea summary"
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-gray-700 font-semibold mb-1.5"
          >
            Description
          </label>
          <textarea
            id="description"
            value={description}
            disabled={isPending}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 min-h-20 h-30 placeholder:text-gray-400"
            placeholder="Enter idea description"
          />
        </div>

        <div>
          <label
            htmlFor="tags"
            className="block text-gray-700 font-semibold mb-1.5"
          >
            Tags
          </label>
          <input
            id="tags"
            type="text"
            value={tagsInput}
            disabled={isPending}
            onChange={(e) => setTagsInput(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 placeholder:text-gray-400"
            placeholder="Enter idea tags (comma separated)"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-200 text-white font-semibold border-none rounded-lg p-2 cursor-pointer shadow-md hover:shadow-lg"
        >
          {isPending ? "Updating Idea" : "Update Idea"}
        </button>
      </form>
    </div>
  );
}
