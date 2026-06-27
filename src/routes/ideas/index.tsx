import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import { fetchIdeas } from "#/api/ideas";
import IdeaCardPro from "#/components/IdeaCardPro";
import type { IdeaType } from "#/types";

const ideaQueryOptions = () =>
  queryOptions({
    queryKey: ["ideas"],
    queryFn: () => fetchIdeas(),
  });

export const Route = createFileRoute("/ideas/")({
  head: () => ({
    meta: [
      {
        title: "IdeaHub - Browse Ideas",
      },
    ],
  }),
  component: IdeasPage,
  loader: async ({ context: { queryClient } }) => {
    return queryClient.ensureQueryData(ideaQueryOptions());
  },
});

function IdeasPage() {
  const { data: ideas } = useSuspenseQuery(ideaQueryOptions());

  return (
    <>
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-t from-blue-950 to-purple-500 bg-clip-text text-transparent mb-3">
          Ideas
        </h1>
        <p className="text-gray-800 text-lg animate-pulse">
          Discover and explore creative ideas
        </p>
      </div>

      <div className="flex flex-wrap gap-8 justify-center items-center">
        {ideas.map((idea: IdeaType) => (
          <IdeaCardPro idea={idea} key={idea._id} />
        ))}
      </div>
    </>
  );
}
