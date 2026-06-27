import IdeaCardHome from "#/components/IdeaCardHome";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Lightbulb, Link } from "lucide-react";

export const Route = createFileRoute("/(auth)")({
  component: AuthLayout,
});

function AuthLayout() {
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

        <section className="flex-1 w-full text-gray-800">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
