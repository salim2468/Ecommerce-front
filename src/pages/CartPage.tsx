import React from "react";
import CustomButton from "../components/CustomButton/CustomButton";
import { MdOutlineClose } from "react-icons/md";

function CartPage() {
  return (
    <div className="lg:px-20 bg-gray-400 flex flex-col md:flex-row">
      <div className="flex-1">
        <CartList />
      </div>
      <div className="bg-gray-400 text-black p-2 pt-10 w-full lg:w-1/3">
        <span className="text-xs font-bold">PRICE DETAIL (5 items)</span>
        <ProductDetailRowComponent label="Total Mrp" value={200} />
        <ProductDetailRowComponent label="Discount" value={20} />
        <ProductDetailRowComponent label="Coupon Disount" value={200} />
        <ProductDetailRowComponent label="Shipping Fee" value={200} />
        <div className="border-b mb-2 mt-1"></div>
        <ProductDetailRowComponent
          label="Total Amount"
          value={200}
          isBold={true}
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

const CartList = () => {
  return (
    <div className="p-4">
        <div className="text-xs text-right text-black font-medium cursor-pointer">REMOVE All</div>
      <CartListCard />
      <CartListCard />
      <CartListCard />
      <CartListCard />
      <CartListCard />
    </div>
  );
};

const CartListCard = () => {
  return (
    <div className="flex my-2 border text-black text-sm">
      <img
        src="https://plus.unsplash.com/premium_photo-1681426472026-60d4bf7b69a1?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Y2FydG9vbnxlbnwwfHwwfHx8MA%3D%3D"
        alt=""
        className="w-30 h-40"
      />
      <div className="flex flex-col p-2 w-full">
        <div className="flex justify-between items-center">
          <span className="font-bold">title</span>
          <MdOutlineClose className="cursor-pointer"/>
        </div>
        <span className="">Men 512 Slim Tapered Fit Light Fade Stretchable Jeans</span>
        <p><span className="font-bold">Size: </span>L</p>
        <p><span className="font-bold">Color: </span>Black</p>
        <p><span className="font-bold">Qty: </span>4</p>
        <div className="flex justify-between">
            <p><span className="font-bold">Price </span>200</p>
            <p><span className="font-bold">Total </span>400</p>
        </div>
      </div>
    </div>
  );
};

interface ProductDetailRowComponentProps {
  label: string;
  value: string | number;
  isBold?: boolean;
}
const ProductDetailRowComponent: React.FC<ProductDetailRowComponentProps> = ({
  label,
  value,
  isBold = false,
}) => {
  return (
    <div className="flex justify-between py-1">
      <p className={`text-sm ${isBold && "font-bold"}`}>{label}</p>
      <p className={`text-sm ${isBold && "font-bold"}`}>{value}</p>
    </div>
  );
};

export default CartPage;
