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
  const [counter, setCounter] = useState<number>(1);
  
  const handleSizeClick = (value: string) => {
    setSelectedSize(value);
    setSelectedColor('');
    setSelectedProductAttribute(null);
  };
  const handleColorClick = (value: ProductAttribute) => {
    if(selectedColor !== value.color){
      setSelectedProductAttribute(value)
      setSelectedColor(value.color);
      setCounter(1);
    }
  }

  const incrementCounter = () => {
    if( counter < (selectedProductAttribute?.quantity ||  5))
    setCounter(counter + 1)
  }
  const decrementCounter = ()  => {
    if(counter > 1) {
      setCounter(counter - 1)
    }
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
    decrementCounter
  }
}

export default useProductAttributeComponent;