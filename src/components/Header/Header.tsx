import React from "react";
import { Link } from "react-router";
import { MdShoppingCart } from "react-icons/md";

const Header:React.FC<{}> = () => {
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
          <Link to="#" className="text-sm">
            Contact
          </Link>
          <Link to="/product/cart">
            <MdShoppingCart/>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
