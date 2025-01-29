import React from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import CartListCard from "../CartListCard/CartListCard";
import { clearCart } from "../../features/cart/cart";
import MessageComponent from "../MessageComponent/MessageComponent";

const CartList: React.FC = () => {
  const cartItems = useAppSelector((state) => state.cart.cartItem);
  const dispatch = useAppDispatch();

  const removeAllItem = () => {
    dispatch(clearCart());
  };

  return (
    <div className="p-4">
      <div
        className="text-xs text-right text-black font-medium cursor-pointer"
        onClick={removeAllItem}
      >
        REMOVE All
      </div>
      {cartItems.length === 0 ? <MessageComponent text="Item not Found" subText="Add Product to cart."/> :cartItems.map((cartItem) => (
        <CartListCard cartItem={cartItem} key={cartItem.selectedProductAttribute?.id} />
      ))}
    </div>
  );
};

export default CartList;
