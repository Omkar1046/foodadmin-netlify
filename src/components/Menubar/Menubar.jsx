import React from "react";
import { assets } from "../../assets/assets";
import "./Menubar.css";

const Menubar = ({ toggleSidebar }) => {
  return (
    <nav className="menubar shadow-sm">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        {/* Sidebar Toggle Button */}
        <button
          className="btn btn-link text-black fs-4 sidebar-toggle"
          onClick={toggleSidebar}>
          <i className="bi bi-list"></i>
        </button>

        {/* Logo + Title */}
        <div className="d-flex align-items-center">
          <img
            src={assets.adminpanel}
            alt="logo"
            height={40}
            width={60}
          />
          <span className="ms-2 fw-bold text-black">Food Admin</span>
        </div>

        {/* Profile Icon */}
        <div>
          <i className="bi bi-person-circle text-white fs-4"></i>
        </div>
      </div>
    </nav>
  );
};

export default Menubar;
