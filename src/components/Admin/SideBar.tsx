import React from "react";
import { MdDashboard, MdDonutSmall, MdPerson } from "react-icons/md";
import { Link } from "react-router";

const SideBar: React.FC = () => {
  return (
    <nav className="text-black text-sm w-40 min-h-screen bg-gray-400 my-1">
      <ul className="p-4">
      <li className="flex items-center gap-2 py-1">
          <MdDashboard size={20}/>
          <Link to="/admin/product">Dashboard</Link>
        </li>
        <li className="flex items-center gap-2">
          <MdDonutSmall size={20} />
          <Link to="/admin/product"> Product</Link>
        </li>
        <li>
          <Link to="/admin/product/add">Add Product</Link>
        </li>

        <li className="flex items-center gap-2">
          <MdPerson size={20}/>
          <Link to="/admin/product">User</Link>
        </li>


        <li>
          <Link to="/admin/product">Product</Link>
        </li>
      </ul>
    </nav>
  );
};

export default SideBar;
