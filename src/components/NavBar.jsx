
import { NavLink, useLocation, useNavigate } from "react-router-dom";

const navLinkStyles = ({ isActive }) => ({
  fontWeight: isActive ? "bold" : "normal",
});

function Navbar() {
  const navigate = useNavigate();
  useLocation();

  const user = JSON.parse(localStorage.getItem("user"));
  const loggedIn = !!user;

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <NavLink style={navLinkStyles} to="/" end className="homee">
        Home
      </NavLink>

      <NavLink style={navLinkStyles} to="/blogs" className="blogs">
        Blogs
      </NavLink>

      {loggedIn ? (
        <>
          {user.role === "admin" && (
            <NavLink style={navLinkStyles} to="/admin" className="adminn">
              Admin
            </NavLink>
          )}

          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink style={navLinkStyles} to="/login" className="loginn">
            Login
          </NavLink>

          <NavLink style={navLinkStyles} to="/register">
            Register
          </NavLink>
        </>
      )}
    </nav>
  );
}

export default Navbar;
