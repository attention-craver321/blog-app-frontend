import { Link, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getBlogById } from "../utils/storage";
import Axios from "axios";

function BlogDetails() {

  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  getBlogById(id)
    .then((data) => {
      setBlog(data);
    })
    .catch((error) => {
      console.log(error);
    })
    .finally(() => {
      setLoading(false);
    });
}, [id]);

if (loading) {
  return <p>Loading blog...</p>;
}

  // const { id } = useParams();
  // const blog = getBlogs().find((item) => String(item.id) === String(id));

  if (!blog) {
    return (
      <div className="container">
        <h2>Blog Not Found</h2>
        <Link to="/blogs">Back to Blogs</Link>
      </div>
    );
  }

   return (
    <div className="blog-details-container">
      <Link to="/blogs" className="back-link">
        ← Back to Blogs
      </Link>

      <article className="blog-article">
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="blog-detail-image"
          />
        )}

        <div className="blog-article-content">
          <h1>{blog.title}</h1>

          <div className="blog-meta">
            <span>By {blog.author || "Admin"}</span>
            <span>{blog.date || ""}</span>
          </div>

          <p className="blog-description">{blog.subtitle}</p>
          <div className="blog-full-content">{blog.content}</div>
        </div>
      </article>
    </div>
  );
}

export default BlogDetails;