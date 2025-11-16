import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Home from "../pages/Home";
import Layout from "../Layout/Layout";
import AddBids from "../pages/AddBids";
import AllBids from "../pages/AllBids";
import MyBids from "../pages/MyBids";
import BidDetails from "../pages/BidDetails";
import Protected from "../Protected/Protected";

const AppRouter = () => {
  const router = createBrowserRouter([
    { path: "/login", element: <Login /> },
    { path: "register", element: <Register /> },
    { path: "/*", element: <p>not found</p> },
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />,
          loader: () => fetch("http://localhost:8080/latest"),
        },
        {
          path: "/allbids",
          element: <AllBids />,
          loader: () => fetch("http://localhost:8080/bids"),
        },
        {
          path: "/create",
          element: <AddBids />,
        },
        {
          path: "/update/:id",
          element: <AddBids />,
        },
        {
          path: "/edit/:id",
          element: (
            // <Protected>
            <AddBids />
            // </Protected>
          ),
        },
        {
          path: "/mybids",
          element: (
            <Protected>
              <MyBids />
            </Protected>
          ),
        },
        {
          path: "/bidDetails/:id",
          element: <BidDetails />,
          loader: ({ params }) =>
            fetch(`http://localhost:8080/bids/${params.id}`),
        },
      ],
    },
  ]);

  return <RouterProvider router={router}></RouterProvider>;
};

export default AppRouter;
