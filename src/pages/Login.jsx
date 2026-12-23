
import { useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/api/login",
        {
          username,
          passwordHash: password
        }
      );

      // Store logged-in user information
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // Redirect based on role
      if (response.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/");
      }

    } catch (err) {
      setErr(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Login</h1>

        {err && <p className="error">{err}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <p className="registerlink">
          Don't have an account?  <Link to="/register">
                                Register here
                             </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
