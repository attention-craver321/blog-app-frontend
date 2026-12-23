import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { getBlogs } from "../utils/storage";

const navLinkStyles = ({ isActive }) => ({
  fontWeight: isActive ? "bold" : "normal",
  textDecoration: isActive ? "underline" : "none",
});

export const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
  getBlogs()
    .then((data) => {
      setBlogs(data);
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      setLoading(false);
    });
}, []);

  return (
    <div className="container">
      <nav className="blogs-tabs">
        <NavLink style={navLinkStyles} to="readerfav" className="readerfav">
          Reader's Picks
        </NavLink>
        <NavLink style={navLinkStyles} to="allblogs" className="allblogs">
          All Blogs
        </NavLink>
      </nav>

      {/* Child routes (ReaderFav / AllBlogs) render here and read `blogs` via useOutletContext */}
      <Outlet context={{ blogs }} />
    </div>
  );
};