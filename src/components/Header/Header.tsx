import { Link } from "react-router";
import cart from "../../assets/online-shopping.png";

function Header() {
  return (
    <nav className="bg-gray-700 text-white">
      <div className="flex items-center justify-between py-6 px-5">
        <div className="flex shrink-0 items-center">
          <span className="font-extrabold text-xl flex items-center">
            <span className="relative flex h-10 w-10">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-10 w-10 bg-sky-500 items-center justify-center">A</span>
            </span>
            Shop
          </span>
        </div>
        <div className="flex space-x-4">
          <Link to="/" className="text-sm font-medium">
            Home
          </Link>
          <Link to="/product" className="text-sm font-medium">
            All
          </Link>
          <Link to="#" className="text-sm font-medium">
            Men
          </Link>
          <Link to="#" className="text-sm font-medium">
            Women
          </Link>
        </div>
        <div className="flex shrink-0 items-center space-x-4">
          <Link to="#" className="text-sm">
            Contact
          </Link>
          <img className="h-5 w-auto text-white" src={cart} alt="User" />
          {/* <img
            class="h-5 w-auto"
            src={user}
            alt="User"
          /> */}
        </div>
      </div>
    </nav>
  );
}

export default Header;
