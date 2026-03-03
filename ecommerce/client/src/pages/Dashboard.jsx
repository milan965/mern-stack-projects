import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      {/* Dashboard Layout */}
      <div className="container-fluid">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-4 col-lg-2 p-0">
            <Sidebar />
          </div>

          {/* Main Content */}
          <div className="col-md-8 col-lg-10 p-4 bg-light min-vh-100">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;