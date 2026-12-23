
import { Link, Route, Routes, Router, useNavigate } from 'react-router-dom';


import { createBrowserRouter } from "react-router-dom";

import Home from "./pages/Home";
import Blogs from "./pages/Blogs";
import AllBlogs from "./pages/AllBlogs";
import ReaderFav from "./pages/ReaderFav";
import BlogDetails from "./pages/BlogDetails";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import NoMatch from "./pages/NoMatch";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/blogs",
    element: <Blogs />
  },
  {
    path: "/allblogs",
    element: <AllBlogs />
  },
  {
    path: "/readerfav",
    element: <ReaderFav />
  },
  {
    path: "/blog/:id",
    element: <BlogDetails />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/admin",
    element: <Admin />
  },
  {
    path: "*",
    element: <NoMatch />
  }
]);

export default router;
