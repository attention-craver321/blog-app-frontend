import { useEffect, useState } from "react";
import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../utils/storage";

function Admin() {
  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [newBlog, setNewBlog] = useState({
    title: "",
    subtitle: "",
    content: "",
    readerPick: false,
    role: "admin"
  })

 useEffect(() => {
  getBlogs()
    .then((data) => {
      setBlogs(data);
    })
    .catch((error) => {
      console.log(error);
    });
}, []);

const handleChange = (e) => {
  const { name, value, type, checked } = e.target;

  setNewBlog({
    ...newBlog,
    [name]: type === "checkbox" ? checked : value
  });
};

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    let savedBlog;

    if (editId !== null) {
      savedBlog = await updateBlog(editId, newBlog);
    } else {
      savedBlog = await createBlog(newBlog);
    }

    let updatedBlogs;

    if (editId !== null) {
      updatedBlogs = blogs.map((blog) =>
        blog.id === editId ? savedBlog : blog
      );
    } else {
      updatedBlogs = [...blogs, savedBlog];
    }

    // Only one Reader's Pick at a time
    if (newBlog.readerPick) {
      updatedBlogs = updatedBlogs.map((blog) =>
        blog.id === savedBlog.id
          ? blog
          : { ...blog, readerPick: false }
      );
    }

    setBlogs(updatedBlogs);

    setNewBlog({
      title: "",
      subtitle: "",
      content: "",
      readerPick: false,
      role: "admin"
    });

    setEditId(null);

  } catch (error) {
    console.log("Error saving blog:", error);
  }
};

const handleDelete = async (id) => {
  if (window.confirm("Are you sure you want to delete this blog?")) {
    try {
      await deleteBlog(id);

      const updatedBlogs = blogs.filter((blog) => blog.id !== id);
      setBlogs(updatedBlogs);

    } catch (error) {
      console.log("Error deleting blog:", error);
    }
  }
};

const handleEdit = (blog) => {
  setNewBlog({
    title: blog.title,
    subtitle: blog.subtitle,
    content: blog.content,
    readerPick: !!blog.readerPick,
    role: "admin"
  });

  setEditId(blog.id);

  window.scrollTo({ top: 0, behavior: "smooth" });
};

const cancelEdit = () => {
  setEditId(null);

  setNewBlog({
    title: "",
    subtitle: "",
    content: "",
    readerPick: false,
    role: "admin"
  });
};

  return (
    <div className="container admin-container">
      <h1>Admin Dashboard</h1>

      <div className="admin-form">
        <h2>{editId !== null ? "Edit Blog" : "Add New Blog"}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Blog Title"
            value={newBlog.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="subtitle"
            placeholder="Blog Subtitle"
            value={newBlog.subtitle}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Write your blog content..."
            rows="8"
            value={newBlog.content}
            onChange={handleChange}
            required
          />
          <label className="pick-checkbox">
            <input
              type="checkbox"
              name="readerPick"
              checked={newBlog.readerPick}
              onChange={handleChange}
            />
            Feature as Reader's Pick
          </label>
          <button type="submit">
            {editId !== null ? "Update Blog" : "Add Blog"}
          </button>
          {editId !== null && (
            <button type="button" className="cancel-btn" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="admin-blog-list">
        <h2>Manage Blogs</h2>
        {blogs.length === 0 && <p>No blogs found.</p>}
        {blogs.map((blog) => (
          <div className="admin-blog" key={blog.id}>
            <div>
              <h3>
                {blog.title}
                {blog.readerPick}
              </h3>
              <p>{blog.subtitle}</p>
            </div>
            <div className="admin-actions">
              <button onClick={() => handleEdit(blog)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(blog.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Admin;