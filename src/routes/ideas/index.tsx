import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { api } from "#/lib/axios";
import type { IdeaType } from "#/types";

const fetchIdea = async (): Promise<IdeaType[]> => {
  const res = await api.get(`/ideas/`);

  return res.data;
};

const ideaQueryOptions = () =>
  queryOptions({
    queryKey: ["ideas"],
    queryFn: () => fetchIdea(),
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
        {ideas.map((idea) => (
          <Link to={`/ideas/${idea.id}`} key={idea.id} className="group">
            <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.005] overflow-hidden flex flex-col h-75 sm:w-90 sm:h-75 max-sm:w-90 md:h-75">
              <div className="p-6 flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-700 transition-colors">
                  {idea.title}
                </h2>

                <p className="text-gray-600 leading-relaxed line-clamp-3">
                  {idea.summary}
                </p>
              </div>

              <div className="p-6 pt-0 mt-auto">
                <div className="flex flex-wrap gap-2 mb-4">
                  {idea.tags.slice(0, 3).map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-gradient-to-b from-cyan-600 to-blue-700 text-white text-sm px-3 py-1 rounded-full font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                  {idea.tags.length > 3 && (
                    <span className="text-gray-400 text-sm">
                      +{idea.tags.length - 3} more
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-400 mt-5 ">
                  <div className="flex items-center gap-2">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <span>
                      {new Date(idea.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
