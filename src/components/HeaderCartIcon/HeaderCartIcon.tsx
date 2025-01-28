import React from "react";
import { useAppSelector } from "../../hooks/redux";
import { MdShoppingCart } from "react-icons/md";
import { Link } from "react-router";

const HeaderCart: React.FC = () => {
  const totalProduct = useAppSelector((state) => state.cart.totalQuantity);
  return (
    <>
      <Link to="/product/cart" className="relative">
        <MdShoppingCart />
        <div className="bg-orange-600 rounded-full h-4 w-4 text-xs text-bold text-center absolute -top-3 -right-3">
          {totalProduct}
        </div>
      </Link>
    </>
  );
};

export default HeaderCart;
