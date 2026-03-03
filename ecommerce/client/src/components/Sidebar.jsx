import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      className="bg-primary text-white p-3 h-100"
      style={{ overflowY: "auto" }}
    >
      <h5 className="mb-4">Admin Panel</h5>

      <ul className="nav flex-column gap-2">

        <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard">
              Dashboard
          </Link>
        </li>

        {/* <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard/sales">
            📊 Sales
          </Link>
        </li> */}

        <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard/add-product">
            📦 Add Products
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard/products">
            📦 Products
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard/users">
            👤 Users
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/dashboard/orders">
            🧾 Orders
          </Link>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;