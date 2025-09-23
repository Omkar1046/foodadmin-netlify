import React from "react";
import { Link, useLocation } from "react-router-dom";
import { assets } from "../../assets/assets";
import "./Sidebar.css";

const Sidebar = ({ sidebarVisible }) => {
  const location = useLocation();

  return (
    <div
      className={`sidebar ${sidebarVisible ? "show" : ""}`}
      id="sidebar-wrapper">
      <div className="sidebar-heading d-flex align-items-center p-3 mb-5">
        <img
          src={assets.adminpanel}
          alt="logo"
          height={40}
          width={60}
        />
        <span className="ms-2 text-black fw-bold">Admin Panel</span>
      </div>
      <div className="list-group list-group-flush">
        <Link
          className={`list-group-item ${location.pathname === "/add" ? "active" : ""}`}
          to="/add">
          <i className="bi bi-plus-circle me-2"></i> Add Food
        </Link>
        <Link
          className={`list-group-item ${location.pathname === "/list" ? "active" : ""}`}
          to="/list">
          <i className="bi bi-list-ul me-2"></i> List Food
        </Link>
        <Link
          className={`list-group-item ${location.pathname === "/orders" ? "active" : ""}`}
          to="/orders">
          <i className="bi bi-cart me-2"></i> Orders
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
