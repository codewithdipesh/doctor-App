import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import "../styles/Layout.css";

const Layout = ({ children }) => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const userMenu = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "Appointments", path: "/appointments", icon: "fa-solid fa-list" },
    { name: "Apply Doctor", path: "/apply-doctor", icon: "fa-solid fa-user-doctor" },
    { name: "Profile", path: "/profile", icon: "fa-solid fa-user" },
  ];

  const adminMenu = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
    { name: "Doctors", path: "/admin/doctors", icon: "fa-solid fa-user-doctor" },
    { name: "Users", path: "/admin/users", icon: "fa-solid fa-users" },
    { name: "Profile", path: "/profile", icon: "fa-solid fa-user" },
  ];

  const doctorMenu = [
    { name: "Home", path: "/", icon: "fa-solid fa-house" },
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
              <div
                key={item.name}
                className={`menu-item ${isActive ? "active" : ""}`}
              >
                <Link to={item.path}>
                  <i className={item.icon}></i>
                  {!collapsed && <span>{item.name}</span>}
                </Link>
              </div>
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
            <h6 className="mb-0 text-muted">
              Welcome, {user?.name || "User"}
            </h6>
          </div>
          <div className="header-right d-flex align-items-center gap-3">
            <Link to="/notifications" className="position-relative">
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
