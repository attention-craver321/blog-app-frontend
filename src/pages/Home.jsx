
import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import { getBlogs } from "../utils/storage";
import Axios from "axios";

function Home() {
  const [blogs, setBlogs] = useState([]);

  // useEffect(() => {
  //   setBlogs(getBlogs());
  // }, []);

  useEffect(() => {
  getBlogs()
    .then((data) => {
      setBlogs(data);
    })
    .catch((error) => {
      console.log(error);
    });
}, []);

  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to My Blog</h1>
        <p>Explore articles, ideas and stories.</p>
      </div>

      <h2 className="section-title">Latest Blogs</h2>

      <div className="blog-grid">
        {blogs.length > 0 ? (
          blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
            />
          ))
        ) : (
          <p>No blogs available yet.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
