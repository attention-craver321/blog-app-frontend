import { useOutletContext } from "react-router-dom";
import BlogCard from "../components/BlogCard";

export const ReaderFav = () => {
  const { blogs } = useOutletContext();
  const picks = blogs.filter((blog) => blog.readerPick);

  return (
    <div className="blog-grid">
      {picks.length > 0 ? (
        picks.map((blog) => <BlogCard key={blog.id} blog={blog} />)
      ) : (
        <p>No Reader's Pick yet. Mark a blog as a pick from the admin dashboard.</p>
      )}
    </div>
  );
};