import { useState } from "react";
import ProductAttribute from "../../interfaces/productAttribute";
import Product from "../../interfaces/products";
import { useAppSelector } from "../redux";

const useProductAttributeComponent = (
  productAttributes: ProductAttribute[],
  product: Product,
  onClick: (selectedAttribute: ProductAttribute | null) => void
) => {
  const finalResult = productAttributes.reduce((result: any, item) => {
    const groupedKey: string = item["size"];
    if (!result[groupedKey]) {
      result[groupedKey] = [];
    }
    result[groupedKey].push(item);

    return result;
  }, {});

  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");
  const [selectedProductAttribute, setSelectedProductAttribute] =
    useState<ProductAttribute | null>(null);
  const [counter, setCounter] = useState<number>(1);

  const handleSizeClick = (value: string) => {
    setSelectedSize(value);
    setSelectedColor("");
    setSelectedProductAttribute(null);
  };
  const handleColorClick = (value: ProductAttribute) => {
    if (selectedColor !== value.color) {
      setSelectedProductAttribute(value);
      setSelectedColor(value.color);
      setCounter(1);
    }
  };

  const incrementCounter = () => {
    if (counter < Math.min(selectedProductAttribute?.quantity || 5, 5))
      setCounter(counter + 1);
  };
  const decrementCounter = () => {
    if (counter > 1) {
      setCounter(counter - 1);
    }
  };

  // to check if existing product attribute is present in cart
  let isSelectedAttributePresentInCart = false;
  const cartProducts = useAppSelector((state) => state.cart.cartItem);
  const isCurrentInCart = cartProducts.filter(
    (item) =>
      item.id === product.id &&
      item.selectedProductAttribute?.id === selectedProductAttribute?.id
  );

  if (isCurrentInCart.length) {
    isSelectedAttributePresentInCart = true;
  }

  return {
    finalResult,
    selectedSize,
    selectedColor,
    selectedProductAttribute,
    counter,
    handleSizeClick,
    handleColorClick,
    incrementCounter,
    decrementCounter,
    setCounter,
    isSelectedAttributePresentInCart,
  };
};

export default useProductAttributeComponent;
