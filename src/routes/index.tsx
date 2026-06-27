import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { Lightbulb } from "lucide-react";
import { fetchIdeas } from "#/api/ideas";
import IdeaCardHome from "#/components/IdeaCardHome";
import type { IdeaType } from "#/types";

const ideaQueryOptions = queryOptions({
  queryKey: ["ideas", { limit: 3 }],
  queryFn: () => fetchIdeas(3),
});

export const Route = createFileRoute("/")({
  component: Home,
  loader: ({ context }) =>
    context.queryClient.ensureQueryData(ideaQueryOptions),
});

function Home() {
  const { data: ideas } = useSuspenseQuery(ideaQueryOptions);
  return (
    <div className="px-4 py-8 md:py-10">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-20">
        <div className="flex flex-col items-start gap-6 lg:sticky lg:top-20 lg:max-w-md">
          <div className="bg-gradient-to-br from-yellow-400 to-orange-400 p-4 rounded-2xl shadow-lg">
            <Lightbulb className="w-16 h-16 text-white animate-pulse" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-yellow-800 to-black bg-clip-text text-transparent">
            Welcome to IdeaDrop
          </h1>
          <p className="text-gray-500 text-xl leading-relaxed">
            Share, explore, and build on the best startup ideas and side
            hustles.
          </p>
        </div>

        <section className="flex-1 w-full">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Latest Ideas
          </h2>

          <ul className="space-y-5 flex flex-col gap-5 items-center">
            {ideas.map((idea: IdeaType) => (
              <IdeaCardHome idea={idea} key={idea._id} />
            ))}
          </ul>

          <div className="mt-8">
            <Link
              to="/ideas"
              className="block w-full text-center bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              Explore All Ideas →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
