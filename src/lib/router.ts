import { createBrowserRouter } from "react-router";

import { Layout, ErrorPage, HomePage, MealDetailsPage } from "@/pages";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: "meals/:id", Component: MealDetailsPage },
    ],
  },
]);

export default router;
