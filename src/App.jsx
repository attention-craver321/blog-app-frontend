import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";
import Navbar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import { NoMatch } from "./pages/NoMatch";
import { Blogs } from "./pages/Blogs";
import { ReaderFav } from "./pages/ReaderFav";
import { AllBlogs } from "./pages/AllBlogs";
import BlogDetails from "./pages/BlogDetails";

// NOTE: no <BrowserRouter> here. It lives once, in main.jsx.
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />

        {/* Nested routes: Blogs renders the tabs + <Outlet /> */}
        <Route path="/blogs" element={<Blogs />}>
          <Route index element={<Navigate to="readerfav" replace />} />
          <Route path="readerfav" element={<ReaderFav />} />
          <Route path="allblogs" element={<AllBlogs />} />
        </Route>

        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}

export default App;

