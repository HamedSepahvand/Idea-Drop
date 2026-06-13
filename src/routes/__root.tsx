import {
  HeadContent,
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { QueryClient } from "@tanstack/react-query";

import "../styles.css";
import Header from "#/components/Header";
import { Link } from "@tanstack/react-router";

type RouterContext = {
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      {
        name: "description",
        content:
          "Share, explore and build on the best startup ideas and side hustles",
      },
      {
        title: "Idea Drop",
      },
    ],
  }),
  component: RootLayout,
  notFoundComponent: NotFoundPage,
});

function RootLayout() {
  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <HeadContent />
        <Header />
        <main className="flex justify-center p-9">
          <div className="max-w-4xl mx-auto p-10 w-full bg-white rounded-2xl shadow-lg">
            <Outlet />
          </div>
        </main>
      </div>

      <TanStackDevtools
        config={{
          position: "bottom-right",
        }}
        plugins={[
          {
            name: "TanStack Router",
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <div className="flex flex-col items-center justify-center text-center py-20">
        <h1 className="text-4xl font-bold text-grray-800 mb-4 ">404</h1>
        <p className="text-xl text-gray-600 mb-6">
          Ooops! The page you are looking for does not exist
        </p>
        <Link
          className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          to="/"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
