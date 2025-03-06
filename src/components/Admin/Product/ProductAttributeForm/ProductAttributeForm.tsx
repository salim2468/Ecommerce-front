import React, { useState } from "react";
import { MdAdd, MdDelete } from "react-icons/md";
import LabelInput from "../../../LabelInput/LabelInput";
import CustomButton from "../../../../common/CustomButton/CustomButton";
import ProductAttributeFormProps from "../../../../interfaces/Admin/components/productAttributeForm";

const ProductAttributeForm: React.FC<ProductAttributeFormProps> = ({
  productAttribute,
  handleProductAttributeChange,
  handleRemoveProductAttribute,
  handleAddProductAttribute,
  handleProductAttributeUpdate,
  isEditMode = false,
}) => {
  const [isDisable, setIsDisable] = useState<boolean>(isEditMode ? true : false);
  return (
    <>
      <div className="flex justify-end gap-2">
        {isEditMode && (
          <>
            {isDisable ? (
              <CustomButton
                title="Edit"
                onClick={() => setIsDisable(!isDisable)}
              />
            ) : (
              <>
                <CustomButton
                  title="Update"
                  onClick={handleProductAttributeUpdate ?? (() => {})}
                />
                <CustomButton
                  title="Cancel"
                  onClick={() => setIsDisable(!isDisable)}
                />
              </>
            )}
          </>
        )}
      </div>
      <div className="bg-gray-200 py-8 px-2 my-4">
        {productAttribute.map((_, index) => (
          <div key={index}>
            <div className=" grid grid-cols-3 gap-4" key={index}>
              <LabelInput
                label="Size"
                type="text"
                name="size"
                value={productAttribute[index].size}
                handleOnChange={(e) => handleProductAttributeChange(index, e)}
                placeholder="S, M, XL... or 30.31,32,..."
                isDisabled={isDisable}
              />
              <LabelInput
                label="Color"
                type="text"
                name="color"
                value={productAttribute[index].color}
                handleOnChange={(e) => handleProductAttributeChange(index, e)}
                placeholder="Black, Green,..."
                isDisabled={isDisable}
              />
              <LabelInput
                label="Quantity"
                type="number"
                name="quantity"
                value={productAttribute[index].quantity}
                handleOnChange={(e) => handleProductAttributeChange(index, e)}
                placeholder="1,2,3,4,...."
                isDisabled={isDisable}
              />
            </div>
            {index !== 0 && (
              <div className="flex justify-end mb-8">
                <CustomButton
                  title="Remove"
                  isDisable={isDisable}
                  onClick={() => handleRemoveProductAttribute(index)}
                  icon={<MdDelete />}
                />
              </div>
            )}
          </div>
        ))}
        <div className="flex justify-end items-end border-t border-gray-300 pt-4">
          <CustomButton
            title="Add"
            icon={<MdAdd />}
            isDisable={isDisable}
            onClick={handleAddProductAttribute}
          />
        </div>
      </div>
    </>
  );
};
export default ProductAttributeForm;
