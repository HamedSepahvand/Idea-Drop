import { Link } from "@tanstack/react-router";

const IdeaCardHome = ({ idea }) => {
  return (
    <li className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 hover:scale-[1.005] border border-gray-100 overflow-hidden w-full lg:w-100">
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
            {idea.title}
          </h3>
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        </div>
        <p className="text-gray-600 mb-3 leading-relaxed">{idea.summary}</p>
        <Link
          to={`/ideas/${idea._id}`}
          className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-all "
        >
          Read more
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
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>
    </li>
  );
};

export default IdeaCardHome;
