import React from "react";
import { MdOutlineClose } from "react-icons/md";
import CartListCardProps from "../../interfaces/cartListCardProps";
import { useAppDispatch } from "../../hooks/redux";
import { removeFromCart } from "../../features/cart/cart";

const CartListCard: React.FC<CartListCardProps> = ({ cartItem }) => {
  const dispatch = useAppDispatch();
  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(cartItem));
  };

  return (
    <div className="flex my-2 border text-black text-sm">
      <img
        src="https://plus.unsplash.com/premium_photo-1681426472026-60d4bf7b69a1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FydG9vbnxlbnwwfHwwfHx8MA%3D%3D"
        alt=""
        className="w-30 h-40"
      />
      <div className="flex flex-col p-2 w-full">
        <div className="flex justify-between items-center">
          <span className="font-bold">{cartItem.name}</span>
          <MdOutlineClose
            className="cursor-pointer"
            onClick={handleRemoveFromCart}
          />
        </div>
        <span className="">{cartItem.description}</span>
        <p>
          <span className="font-bold">Size: </span>
          {cartItem?.selectedProductAttribute?.size}
        </p>
        <p>
          <span className="font-bold">Color: </span>
          {cartItem?.selectedProductAttribute?.color}
        </p>
        <p>
          <span className="font-bold">Qty: </span>
          {cartItem.quantity}
        </p>
        <div className="flex justify-between">
          <p>
            <span className="font-bold">Price </span>
            {cartItem.price}
          </p>
          <p>
            <span className="font-bold">Total </span>
            {cartItem.total}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartListCard;
