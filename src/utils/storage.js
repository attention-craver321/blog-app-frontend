
const BLOG_KEY = "blogs";
const API_URL = "http://localhost:8000/api/blogs";
const AUTH_KEY = "isLoggedIn";

// Get all blogs
import axios from "axios";

export const getBlogs = async () => {
  const response = await axios.get(
    "http://localhost:8000/api/blogs"
  );

  return Array.isArray(response.data)
    ? response.data
    : [response.data];
};

export const getBlogById = async (id) => {

  const response = await axios.get(
    `http://localhost:8000/api/blogs/${id}`
  );

  return response.data;

};

export const createBlog = async (blog) => {
  const response = await axios.post(API_URL, blog);
  return response.data;
};

export const updateBlog = async (id, blog) => {
  const response = await axios.put(`${API_URL}/${id}`, blog);
  return response.data;
};

export const deleteBlog = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    data: {
      role: "admin"
    }
  });

  return response.data;
};


// Login
export const loginUser = (username, password) => {
  if (username === "admin" && password === "admin123") {
    localStorage.setItem(AUTH_KEY, "true");
    return true;
  }
  return false;
};

// Check login
export const isLoggedIn = () => {
  return localStorage.getItem(AUTH_KEY) === "true";
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
};


