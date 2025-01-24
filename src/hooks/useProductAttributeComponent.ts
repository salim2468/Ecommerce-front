import { useState } from "react";
import ProductAttribute from "../interfaces/productAttribute";

const useProductAttributeComponent = (productAttributes: ProductAttribute[],onClick: (selectedAttribute: ProductAttribute | null) => void) => {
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
  const [selectedProductAttribute, setSelectedProductAttribute] = useState<ProductAttribute | null>(null);
  
  const handleSizeClick = (value: string) => {
    setSelectedSize(value);
    setSelectedColor('');
    setSelectedProductAttribute(null);
  };
  const handleColorClick = (value: ProductAttribute) => {
    console.log('dfajksdhfjkashdfj', value);
    setSelectedProductAttribute(value)
    setSelectedColor(value.color);
  }

  return {
    finalResult,
    selectedSize,
    selectedColor,
    selectedProductAttribute,
    handleSizeClick,
    handleColorClick,
  }
}

export default useProductAttributeComponent;