import React from "react";
import PriceDetailRowComponent from "../PriceDetailRowComponent/PriceDetailRowComponent";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { useNavigate } from "react-router";
import CustomButton from "../../common/CustomButton/CustomButton";
import { usePlaceOrder } from "../../hooks/orders";
import { clearCart } from "../../features/cart/cart";
import { toast } from "react-toastify";
import PlaceOrderPayload from "../../interfaces/placeOrderPayloadInterface";

const PriceDetailCompomponent: React.FC = () => {
  const totalPrice = useAppSelector((state) => state.cart.totalPrice);
  const products = useAppSelector((state) => state.cart.cartItem);
  const totalQuantity = useAppSelector((state) => state.cart.totalQuantity);
  const user = useAppSelector((state) => state.user.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const onSuccess = () => {
    dispatch(clearCart());
  }
  const onError = (error: any) => {
    console.log(error);
    toast.error(`${error}`);
  }
  const { mutate } = usePlaceOrder(onSuccess, onError);

  const handlePlaceOrder = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
      return;
    }
    const finalData: PlaceOrderPayload = { products, totalPrice, totalQuantity };
    if (totalPrice > 0 && totalQuantity > 0) {
      mutate(finalData);
    }
  };



  return (
    <div className="bg-gray-400 text-black p-2 pt-10 w-full lg:w-1/3">
      <span className="text-xs font-bold">PRICE DETAIL (5 items)</span>
      <PriceDetailRowComponent
        label="Total Mrp"
        value={totalPrice}
        isValueBold={true}
      />
      <PriceDetailRowComponent label="Discount" value={0} isValueBold={true} />
      <PriceDetailRowComponent
        label="Coupon Disount"
        value="Apply Coupon"
        isValueBold={true}
      />
      <PriceDetailRowComponent
        label="Shipping Fee"
        value={100}
        isValueBold={true}
      />
      <div className="border-b mb-2 mt-1"></div>
      <PriceDetailRowComponent
        label="Total Amount"
        value={totalPrice + 100}
        isLabelBold={true}
        isValueBold={true}
      />
      <CustomButton
        title="PlACE ORDER"
        onClick={handlePlaceOrder}
        buttonType="primary"
        style="my-2"
      />
    </div>
  );
};

export default PriceDetailCompomponent;
