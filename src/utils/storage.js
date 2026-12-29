
const BLOG_KEY = "blogs";
const API_URL = `${import.meta.env.VITE_API_URL}/api/blogs`;
export const BASE_URL = import.meta.env.VITE_API_URL;
const AUTH_KEY = "isLoggedIn";

// Get all blogs
import axios from "axios";

export const getBlogs = async () => {
  const response = await axios.get(API_URL);

  return Array.isArray(response.data)
    ? response.data
    : [response.data];
};

export const getBlogById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);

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
export const loginUser = async (username, password) => {
  const response = await axios.post(
    `${import.meta.env.VITE_API_URL}/api/login`,
    {
      username,
      passwordHash: password
    }
  );

  return response.data;
};

// Check login
export const isLoggedIn = () => {
  return localStorage.getItem(AUTH_KEY) === "true";
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(AUTH_KEY);
};


