import React from "react";
import ProductAttributeComponentProps from "../../interfaces/productAttributeComponentProps";
import ProductAttribute from "../../interfaces/productAttribute";
import useProductAttributeComponent from "../../hooks/useProductAttributeComponent";
import CustomButton from "../CustomButton/CustomButton";
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";




const ProductAttributeComponent: React.FC<ProductAttributeComponentProps> = ({
  productAttributes = [],
  onClick,
}) => {
  console.log("ProductAttributeComponent");

  const {
    finalResult,
    selectedSize,
    selectedColor,
    handleSizeClick,
    handleColorClick,
  } = useProductAttributeComponent(productAttributes, onClick);

  const handleAddToCart = () => {
    console.log("handleClick");
  };
  const handleAddToWishList = () => {
    console.log("handleAddToWishList");
  };


  return (
    <div>
      <div className="py-3">
        <p className="text-xs font-bold pb-2">SELECT SIZE</p>
        <div className="flex space-x-3">
          {Object.keys(finalResult).map((size) => (
            <span
              key={size}
              className={`rounded-full w-8 h-8 p-5 flex items-center justify-center hover:cursor-pointer border-2 border-gray-500 ${
                selectedSize === size
                  ? "border-gray-800 bg-gray-400 text-gray-900"
                  : ""
              }`}
              onClick={() => handleSizeClick(size)}
            >
              {size}
            </span>
          ))}
        </div>
      </div>
      <div className="flex space-x-2 py-2">
      {finalResult[selectedSize]?.map((item: ProductAttribute) => (
        <span
          key={item.id}
          className={`border border-gray-400 text-xs px-2 py-1 font-semibold ${
            selectedColor === item.color
           && "bg-gray-400"}`}
          onClick={() => handleColorClick(item)}
        >
          {item.color}
        </span>
      ))}
    </div>
    <div className="py-2 flex gap-2">
            <CustomButton
              title="ADD TO CART"
              icon={<MdOutlineShoppingCart/>}
              onClick={handleAddToCart}
              buttonType="primaryLarge"
            />
            <CustomButton
              title="Wishlist"
              icon={<FaRegHeart/>}
              onClick={handleAddToWishList}
              buttonType="secondaryLarge"
            />
          </div>
    </div>
  );
};

export default ProductAttributeComponent;
