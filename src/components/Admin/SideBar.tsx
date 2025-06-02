import React from "react";
import { MdDashboard } from "react-icons/md";
import { NavLink } from "react-router";

const SideBar: React.FC = () => {
  return (
    <nav className="text-black text-sm w-60 min-h-screen bg-gray-600 my-1 text-white">
      <ul className="p-4">
        <li className="flex items-center gap-2 pb-1 border-b mb-2">
          <NavLink
            to="/admin/product"
            className={({ isActive }) =>
              `flex gap-x-2 text-sm w-full my-1 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900 px-1" : " hover:bg-gray-400"
              }`
            }
          >
            <MdDashboard size={20} />
            Dashboard
          </NavLink>
        </li>
        <span className="text-xs font-bold">PRODUCT</span>
        <li className="flex">
          <NavLink
            to="/admin/product"
            end
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            Products
          </NavLink>
        </li>
        <li className="flex pb-1 border-b mb-2">
          <NavLink
            to="/admin/product/add"
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            Add Product
          </NavLink>
        </li>
        <span className="text-xs">Order Management</span>
        <li className="flex">
          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            Order
          </NavLink>
        </li>
        <li className="flex pb-1 border-b mb-2">
          <NavLink
            to="/admin/orders"
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            Customer
          </NavLink>
        </li>
        <span className="text-xs font-bold">USER</span>
        <li className="flex">
          <NavLink
            to="/admin/users"
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            User
          </NavLink>
        </li>
        <li className="flex pb-1 border-b mb-2">
          <NavLink
            to="/admin/users/roles"
            className={({ isActive }) =>
              `text-sm w-full my-1 px-4 py-2 rounded transition-colors duration-200 ${
                isActive ? "bg-gray-900" : " hover:bg-gray-400"
              }`
            }
          >
            Role
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default SideBar;
