import React, { useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Menubar from "../Menubar/Menubar";
import "./DashboardLayout.css";

const DashboardLayout = ({ children }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  return (
    <div className="dashboard-layout">
      <Sidebar sidebarVisible={sidebarVisible} />
      <div className="main-content">
        <Menubar toggleSidebar={toggleSidebar} />
        <div className="content-area p-3">{children}</div>
      </div>
    </div>
  );
};

export default DashboardLayout;
