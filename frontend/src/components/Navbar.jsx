

import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { FiLogOut, FiLogIn, FiUserPlus, FiMenu, FiHome, FiFilm } from "react-icons/fi";
import { MdAdminPanelSettings } from "react-icons/md";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isAdmin = user?.role === "admin";

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate("/")}>
        <FiFilm className="brand-icon" />
        <span>MovieReview</span>
      </div>

      <ul className="navbar-menu">
        <li onClick={() => navigate("/")}><FiHome /> Home</li>
        <li>Popular</li>
        <li>Top Rated</li>
        <li>Upcoming</li>
      </ul>

      <input
        type="text"
        placeholder="Search movie..."
        className="search"
      />

      <div className="auth-buttons">
        {isAuthenticated ? (
          <>
            <span className="user-name">
              <FiMenu className="user-icon" />
              {user?.name}
            </span>
            {isAdmin && (
              <button
                className="admin-btn"
                onClick={() => navigate("/admin")}
                title="Admin Panel"
              >
                <MdAdminPanelSettings />
                Admin
              </button>
            )}
            <button className="logout-btn" onClick={handleLogout}>
              <FiLogOut />
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              <FiLogIn />
              Login
            </button>
            <button
              className="register-btn"
              onClick={() => navigate("/register")}
            >
              <FiUserPlus />
              Register
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;