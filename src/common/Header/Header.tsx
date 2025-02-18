import React from "react";
import { Link, resolvePath } from "react-router";
import { MdKeyboardArrowDown, MdPerson } from "react-icons/md";
import { useAppSelector } from "../../hooks/redux";
import { useDispatch } from "react-redux";
import { logoutUser } from "../../features/user/user";
import HeaderCart from "../../components/HeaderCartIcon/HeaderCartIcon";
import { logout } from "../../api/logout";

const Header: React.FC = () => {
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);
  const dispatch = useDispatch();
  const handleLogout = async () => {
    await logout();
    dispatch(logoutUser());
  };
  return (
    <nav className="bg-gray-700 text-white">
      <div className="flex items-center justify-between py-6 px-5">
        <div className="flex shrink-0 items-center">
          <span className="font-extrabold text-xl flex items-center">
            E-cloth
          </span>
        </div>
        <div className="flex space-x-4">
          <Link to="/" className="text-sm font-medium">
            Home
          </Link>
          <Link to="/product/men" className="text-sm font-medium">
            Men
          </Link>
          <Link to="/product/women" className="text-sm font-medium">
            Women
          </Link>
        </div>
        <div className="flex shrink-0 items-center space-x-4">
          {!isAuthenticated ? (
            <Link
              to="/login"
              className="text-xs font-bold px-4 py-2 bg-gray-900 border-none rounded-full"
            >
              Login
            </Link>
          ) : (
            <div className="relative inline-block group">
              <div className="px-3 py-1 bg-white border-none rounded-full shadow-sm text-gray-900 font-semibold bg-gray-900 fill-gray-100 flex items-center justify-content cursor-pointer">
                <MdPerson
                  className="bg-gray-900 rounded-full p-1 fill-gray-100"
                  size={26}
                  aria-expanded="true"
                  aria-haspopup="true"
                />
                <MdKeyboardArrowDown className="fill-gray-100" />
              </div>
              <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-200 shadow-lg rounded-md opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-opacity duration-200 text-sm z-20">
                <ul className="py-2">
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Account settings
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      Support
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-100"
                    >
                      License
                    </a>
                  </li>
                  <li>
                    <button
                      type="submit"
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                      onClick={handleLogout}
                    >
                      Sign out
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          )}
          <HeaderCart />
        </div>
      </div>
    </nav>
  );
};

export default Header;
