import { createBrowserRouter } from "react-router";

import Navbar from "@/components/Navbar";
import { ErrorPage, HomePage, RecipeDetailsPage } from "@/pages";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Navbar,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: "recipes/:id", Component: RecipeDetailsPage },
    ],
  },
]);

export default router;
