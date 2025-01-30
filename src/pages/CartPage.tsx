import React from "react";
import CartList from "../components/CartList/CartList";
import PriceDetailCompomponent from "../components/PriceDetailComponent/PriceDetailComponent";

const CartPage: React.FC = () => {
  return (
    <div className="lg:px-20 bg-gray-400 flex flex-col md:flex-row min-h-lvh">
      <div className="flex-1">
        <CartList />
      </div>
      <PriceDetailCompomponent/>
    </div>
  );
};

export default CartPage;
