import { useState } from "react";
import ProductAttribute from "../../interfaces/productAttribute";

const useProductAttributeForm = (productId = 0) => {  
  const defalutProductAttributeValue: ProductAttribute = {
    size: "",
    color: "",
    quantity: 0,
    product_id: 0,
    id: 0,
  };
  const [productAttribute, setProductAttribute] = useState<ProductAttribute[]>([
    defalutProductAttributeValue,
  ]);
  // const handleAddProductAttribute = () => {
  //   setProductAttribute((prev) => [...prev, {...defalutProductAttributeValue, product_id: productId}]);
  // };
  // const handleRemoveProductAttribute = (removedItemIndex: number) => {
  //   setProductAttribute((prev) =>
  //     prev.filter((_, index) => index !== removedItemIndex)
  //   );
  // };

  const handleProductAttributeChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    let updatedAttributes: ProductAttribute[] = [...productAttribute];
    updatedAttributes[index] = {
      ...updatedAttributes[index],
      [name]:
        name === "quantity"
          ? value !== ""
            ? parseInt(value, 10)
            : value
          : value,
    };
    setProductAttribute(updatedAttributes);
  };

  return {
    // handleAddProductAttribute,
    // handleRemoveProductAttribute,
    handleProductAttributeChange,
    productAttribute,
    setProductAttribute,
  };
};

export default useProductAttributeForm;