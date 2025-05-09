import React from "react";
import ProductAttribute from "../../interfaces/productAttribute";
import { MdBookmarkBorder, MdOutlineBookmark, MdOutlineShoppingCart } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { addToCart } from "../../features/cart/cart";
import { useNavigate } from "react-router";
import MessageComponent from "../MessageComponent/MessageComponent";
import CustomButton from "../../common/CustomButton/CustomButton";
import ProductAttributeComponentProps from "../../interfaces/components/productAttributeComponentProps";
import useProductAttributeComponent from "../../hooks/components/useProductAttributeComponent";
import { useStoreBookMarkProducts } from "../../hooks/bookmarkProducts";
import User from "../../interfaces/store/user/user";
import { useQueryClient } from "@tanstack/react-query";

const ProductAttributeComponent: React.FC<ProductAttributeComponentProps> = ({
  productAttributes = [],
  product,
  onClick,
}) => {
  const {
    finalResult,
    selectedSize,
    selectedColor,
    selectedProductAttribute,
    counter,
    handleSizeClick,
    handleColorClick,
    incrementCounter,
    decrementCounter,
    isSelectedAttributePresentInCart,
  } = useProductAttributeComponent(productAttributes, product, onClick);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user.user);
  const queryClient = useQueryClient();

  const onSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['product'] });
  }
  const {mutate} = useStoreBookMarkProducts(onSuccess);

  const handleAddToCart = () => {
    const total = counter * product.price;
    dispatch(
      addToCart({
        ...product,
        selectedProductAttribute,
        quantity: counter,
        total,
      })
    );
  };

  const handleGoToCart = () => {
    navigate("/product/cart");
  };

  const handleAddToWishList = () => {
    if(user) {
      mutate({product_id: product.id, user_id: (user as User).id})
    } else {
      navigate('/login')
    }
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
      <div className="flex space-x-2 py-2 items-center">
        <p className="text-xs font-bold">COLOR</p>
        {finalResult[selectedSize]?.map((item: ProductAttribute) => (
          <span
            key={item.id}
            className={`border border-gray-400 text-xs px-2 py-1 font-semibold cursor-pointer ${
              selectedColor === item.color && "bg-gray-400"
            }`}
            onClick={() => handleColorClick(item)}
          >
            {item.color}
          </span>
        ))}
      </div>
      {isSelectedAttributePresentInCart && (
        <MessageComponent text="This Item is already added to cart. Please check in cart." />
      )}
      {selectedProductAttribute?.id && !isSelectedAttributePresentInCart && (
        <div className="flex items-center space-x-2">
          <CustomButton
            title="-"
            onClick={decrementCounter}
            buttonSize="small"
          />
          <span className="font-bold text-sm">{counter}</span>
          <CustomButton
            title="+"
            onClick={incrementCounter}
            buttonSize="small"
          />
        </div>
      )}
      <div className="py-2 flex gap-2 flex-wrap">
        {isSelectedAttributePresentInCart ? (
          <CustomButton
            title="GO TO CART"
            icon={<MdOutlineShoppingCart />}
            onClick={handleGoToCart}
          />
        ) : (
          <CustomButton
            title="ADD TO CART"
            icon={<MdOutlineShoppingCart />}
            onClick={handleAddToCart}
            isDisable={selectedProductAttribute?.id ? false : true}
          />
        )}
        <CustomButton
          title={product.isBookmarked ? "Remove From Bookmark" : "Add To Bookmark" }
          icon={product.isBookmarked ? <MdOutlineBookmark size={18}/> : <MdBookmarkBorder size={18}/> }
          onClick={handleAddToWishList}
          buttonType="secondary"
        />
      </div>
    </div>
  );
};

export default ProductAttributeComponent;
