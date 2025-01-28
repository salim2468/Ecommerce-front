import React from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import CartList from "../components/CartList/CartList";
import PriceDetailRowComponent from "../components/PriceDetailRowComponent/PriceDetailRowComponent";

const CartPage:React.FC = () => {
  return (
    <div className="lg:px-20 bg-gray-400 flex flex-col md:flex-row min-h-lvh">
      <div className="flex-1">
        <CartList />
      </div>
      <div className="bg-gray-400 text-black p-2 pt-10 w-full lg:w-1/3">
        <span className="text-xs font-bold">PRICE DETAIL (5 items)</span>
        <PriceDetailRowComponent label="Total Mrp" value={200} isValueBold={true}/>
        <PriceDetailRowComponent label="Discount" value={20} isValueBold={true}/>
        <PriceDetailRowComponent label="Coupon Disount" value={200} isValueBold={true}/>
        <PriceDetailRowComponent label="Shipping Fee" value={200} isValueBold={true}/>
        <div className="border-b mb-2 mt-1"></div>
        <PriceDetailRowComponent
          label="Total Amount"
          value={200}
          isLabelBold={true}
          isValueBold={true}
        />
        <CustomButton
          title="PlACE ORDER"
          onClick={() => {}}
          buttonType="primary"
          style="my-2"
        />
      </div>
    </div>
  );
}

export default CartPage;
