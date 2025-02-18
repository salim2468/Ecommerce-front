import React from "react";
import PriceDetailRowComponent from "../PriceDetailRowComponent/PriceDetailRowComponent";
import { useAppSelector } from "../../hooks/redux";
import { useNavigate } from "react-router";
import CustomButton from "../../common/CustomButton/CustomButton";

const PriceDetailCompomponent:React.FC = () => {
  const totalPrice = useAppSelector((state)=> state.cart.totalPrice)
  const navigate = useNavigate();
  const user = null;
  const handlePlaceOrder = () => {
    if (!user) {
      navigate(`/login?redirect=${encodeURIComponent(location.pathname)}`);
    }
  }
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
