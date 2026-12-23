import { Link } from "react-router-dom";
import axios from "axios";

function BlogCard({ blog }) {
     console.log(blog);

  return (
    <div className="blog-card">
      <h2>{blog.title}</h2>
      <p>{blog.subtitle}</p>
      <Link to={`/blog/${blog.id}`}>Read More →</Link>
    </div>
    // <div className="blog-card">
    //   <h2>{blog.title}</h2>
    //   <p>{blog.subtitle}</p>
    //   <Link to={`/blog/${blog.id}`}>Read More →</Link>
    // </div>
  );
    
}

export default BlogCard;