import { createBrowserRouter } from "react-router";

import { Layout, ErrorPage, HomePage, RecipeDetailsPage } from "@/pages";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: "recipes/:id", Component: RecipeDetailsPage },
    ],
  },
]);

export default router;
