import React from "react";
import { MdLocationOn, MdPerson, MdShoppingBag } from "react-icons/md";
import { NavLink } from "react-router";

const ProfileSideBar: React.FC = () => {
  return (
    <div className="w-64 text-sm mr-2">
      <ul className="">
        <NavLink
          to="/setting/account"
          className={({ isActive }) =>
            `p-2 flex items-center gap-x-1 ${
              isActive ? "bg-gray-100 text-gray-700 font-bold" : ""
            }`
          }
        >
          <MdPerson size={17} />
          Personal Information
        </NavLink>
        <NavLink
          to="/setting/address"
          className={({ isActive }) =>
            `p-2 flex items-center gap-x-1 ${
              isActive ? "bg-gray-100 text-gray-700 font-bold" : ""
            }`
          }
        >
          <MdLocationOn size={17} />
          Address
        </NavLink>
        <NavLink
          to="/setting/orders"
          className={({ isActive }) =>
            `p-2 flex items-center gap-x-1 ${
              isActive ? "bg-gray-100 text-gray-700 font-bold" : ""
            }`
          }
        >
          <MdShoppingBag size={17} />
          My Orders
        </NavLink>
        <NavLink
          to="/setting/reviews"
          className={({ isActive }) =>
            `p-2 flex items-center gap-x-1 ${
              isActive ? "bg-gray-100 text-gray-700 font-bold" : ""
            }`
          }
        >
          <MdLocationOn size={17} />
          My Review
        </NavLink>
      </ul>
    </div>
  );
};

export default ProfileSideBar;
