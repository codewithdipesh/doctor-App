import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { clearUser } from "../redux/features/userSlice";
import "../styles/Layout.css";

const Layout = ({ children }) => {
  const { user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const userMenu = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "Doctors", path: "/", icon: "fa-solid fa-stethoscope" },
    { name: "Apply Doctor", path: "/apply-doctor", icon: "fa-solid fa-user-doctor" },
    { name: "Appointments", path: "/appointments", icon: "fa-solid fa-list" },
    { name: "Profile", path: "/profile", icon: "fa-solid fa-user" },
  ];

  const adminMenu = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "Doctors", path: "/admin/doctors", icon: "fa-solid fa-user-doctor" },
    { name: "Users", path: "/admin/users", icon: "fa-solid fa-users" },
    { name: "Appointments", path: "/admin/appointments", icon: "fa-solid fa-list" },
    { name: "Profile", path: "/profile", icon: "fa-solid fa-user" },
  ];

  const doctorMenu = [
    { name: "Appointments", path: "/doctor/appointments", icon: "fa-solid fa-list" },
    { name: "Profile", path: "/doctor/profile", icon: "fa-solid fa-user" },
  ];

  const getMenu = () => {
    if (user?.isAdmin) return adminMenu;
    if (user?.isDoctor) return doctorMenu;
    return userMenu;
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(clearUser());
    navigate("/login");
  };

  const unreadNotifications = user?.notifications?.length || 0;

  return (
    <div className="main-layout">
      {/* Sidebar */}
      <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>
        <div className="sidebar-header">
          <h5 className="logo-text">{collapsed ? "DA" : "DoctorApp"}</h5>
          <button
            className="toggle-btn"
            onClick={() => setCollapsed(!collapsed)}
          >
            <i className={`fa-solid ${collapsed ? "fa-bars" : "fa-xmark"}`}></i>
          </button>
        </div>

        <div className="sidebar-menu">
          {getMenu().map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`menu-item ${isActive ? "active" : ""}`}
              >
                <i className={item.icon}></i>
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>

        <div className="sidebar-footer">
          <div className="menu-item" onClick={handleLogout}>
            <i className="fa-solid fa-right-from-bracket"></i>
            {!collapsed && <span>Logout</span>}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="content">
        {/* Header */}
        <div className="header">
          <div className="header-left">
            <div>
              <h6 className="mb-0 text-muted">Welcome, {user?.name || "User"}</h6>
              <small className="text-muted">{user?.isAdmin ? "Admin Portal" : user?.isDoctor ? "Doctor Dashboard" : "Patient Portal"}</small>
            </div>
          </div>
          <div className="header-right d-flex align-items-center gap-3">
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`}></i>
            </button>
            <Link to="/notifications" className="position-relative notification-link">
              <i className="fa-solid fa-bell fs-5"></i>
              {unreadNotifications > 0 && (
                <span className="badge bg-danger notification-badge">
                  {unreadNotifications}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Page Content */}
        <div className="body">{children}</div>
      </div>
    </div>
  );
};

export default Layout;
