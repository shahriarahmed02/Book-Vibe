import { createBrowserRouter } from "react-router";
import Mainlayout from "./layout/Mainlayout";
import Homepage from "./pages/homepage/Homepage";
import Books from "./pages/books/Books";
import ErrorPage from "./pages/errorpage/Errorpage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element:<Homepage />
      },
      {
        path: "/books",
        element:<Books />
      }
    ],
    errorElement: <ErrorPage />,
  },

]);
