import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "flowbite";
import "./index.css";

import App from "./App.jsx";
import Home from "./pages/Home.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Courses from "./pages/Courses.jsx";
import Events from "./pages/Events.jsx";
import Blog from "./pages/Blog.jsx";
import Contacts from "./pages/Contacts.jsx";
import CoursesItem from "./pages/CoursesItem.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "", element: <Home /> },
      { path: "about", element: <AboutUs /> },
      { path: "courses", element: <Courses /> },
      { path: "courses/:id", element: <CoursesItem /> },
      { path: "events", element: <Events /> },
      { path: "blog", element: <Blog /> },
      { path: "contacts", element: <Contacts /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>
);
