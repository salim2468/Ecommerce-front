import React from "react";
import { Outlet } from "react-router";
import SideBar from "../../components/Admin/SideBar";

const AdminLayout:React.FC = () => {
  return (
    <main className="flex bg-gray-100">
      <SideBar />
      <div className="flex-1 overflow-x-auto">
        <Outlet />
      </div>
    </main>
  );
}

export default AdminLayout;
