import React from "react";
import { MdOutlineClose } from "react-icons/md";
import { useAppDispatch } from "../../hooks/redux";
import { removeFromCart, updateQuantity } from "../../features/cart/cart";
import CounterComponent from "../CounterComponent/CounterComponent";
import CartListCardProps from "../../interfaces/components/cartListCardProps";

const CartListCard: React.FC<CartListCardProps> = ({ cartItem }) => {

  const dispatch = useAppDispatch();
  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(cartItem));
  };
  const handleQuantityChange = (quantity: number) => {
    dispatch(
      updateQuantity({
        quantity,
        product_id: cartItem.id,
        product_attribute_id: cartItem?.selectedProductAttribute?.id ?? 0,
      })
    );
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
          <span className="mr-1">Size: </span>
          <span className="font-bold">
            {cartItem?.selectedProductAttribute?.size}
          </span>
        </p>
        <p>
          <span className="mr-1">Color: </span>
          <span className="font-bold">
            {cartItem?.selectedProductAttribute?.color}
          </span>
        </p>
        <p>
          <span className="mr-1">Price</span>
          <span className="font-bold">{cartItem.price}</span>
        </p>
        <div className="flex justify-between pt-1">
          <div className="flex items-center">
            <span className="font-bold mr-2">Qty: </span>
            <CounterComponent
              value={cartItem?.quantity}
              maxValue={cartItem.selectedProductAttribute?.quantity}
              hanldeChange={handleQuantityChange}
            />
          </div>
          <p>
            <span>Total </span>
            <span className="font-bold text-base">{cartItem.total}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartListCard;
