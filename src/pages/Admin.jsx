import { useEffect, useState } from "react";
import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../utils/storage";

const emptyForm = { title: "", subtitle: "", content: "", readerPick: false };

function Admin() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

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
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    let savedBlog;

    if (editId !== null) {
      savedBlog = await updateBlog(editId, form);
    } else {
      savedBlog = await createBlog(form);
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
    if (form.readerPick) {
      updatedBlogs = updatedBlogs.map((blog) =>
        blog.id === savedBlog.id
          ? blog
          : { ...blog, readerPick: false }
      );
    }

    setBlogs(updatedBlogs);
    setForm(emptyForm);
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
    setForm({
      title: blog.title,
      subtitle: blog.subtitle,
      content: blog.content,
      readerPick: !!blog.readerPick,
    });
    setEditId(blog.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm(emptyForm);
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
            value={form.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="subtitle"
            placeholder="Blog Subtitle"
            value={form.subtitle}
            onChange={handleChange}
            required
          />
          <textarea
            name="content"
            placeholder="Write your blog content..."
            rows="8"
            value={form.content}
            onChange={handleChange}
            required
          />
          <label className="pick-checkbox">
            <input
              type="checkbox"
              name="readerPick"
              checked={form.readerPick}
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
                {blog.readerPick && " (Reader's Pick)"}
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