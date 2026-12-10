import { createBrowserRouter } from "react-router";
import { RootLayout } from "@/routes/root-layout";
import { RouteError } from "@/routes/route-error";
import { HomePage } from "@/routes/home";
import { AboutPage } from "@/routes/about";
import { NotFoundPage } from "@/routes/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
