import React, { useEffect, useState } from "react";
import ProductAttributeComponentProps from "../../interfaces/productAttributeComponentProps";
import ProductAttribute from "../../interfaces/productAttribute";

const useProductAttributeComponent = (productAttributes, onClick) => {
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
  useEffect(() => {
    onClick(selectedProductAttribute);
  }, [selectedProductAttribute])

  return {
    finalResult,
    selectedSize,
    selectedColor,
    selectedProductAttribute,
    handleSizeClick,
    handleColorClick,
  }
}
const ProductAttributeComponent: React.FC<ProductAttributeComponentProps> = ({
  productAttributes = [],
  onClick,
}) => {
  console.log("ProductAttributeComponent");

  const {
    finalResult,
    selectedSize,
    selectedColor,
    selectedProductAttribute,
    handleSizeClick,
    handleColorClick,
  } = useProductAttributeComponent(productAttributes, onClick);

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
    </div>
  );
};

export default ProductAttributeComponent;
