import { useOutletContext } from "react-router-dom";
import BlogCard from "../components/BlogCard";

export const AllBlogs = () => {
  const { blogs = [] } = useOutletContext() ?? {};

  return (
    <div className="blog-grid">
      {blogs.length > 0 ? (
        blogs.map((blog) => <BlogCard key={blog.id} blog={blog} />)
      ) : (
        <p>No blogs available yet.</p>
      )}
    </div>
  );
}