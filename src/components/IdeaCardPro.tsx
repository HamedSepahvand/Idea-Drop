import { Link } from "@tanstack/react-router";
import { Pen } from "lucide-react";

const IdeaCardPro = ({ idea }) => {
  return (
    <Link to={`/ideas/${idea._id}`} className="group">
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
            {idea.editedAt && (
              <div className="flex items-center gap-1">
                <Pen className="w-5 h-5" />
                <span>
                  {new Date(idea.editedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default IdeaCardPro;
