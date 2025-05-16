import React, { useState } from "react";
import { MdAdd, MdDelete } from "react-icons/md";
import LabelInput from "../../../LabelInput/LabelInput";
import CustomButton from "../../../../common/CustomButton/CustomButton";
import ProductAttributeFormProps from "../../../../interfaces/Admin/components/productAttributeForm";
import { FieldArray, Formik } from "formik";
import productAttributeValidationSchema from "../../../../validation/admin/productAttirbuteValidatioSchema";

const initialValues = {
  product_attributes: [{ size: "", color: "", quantity: 0 }],
};

const ProductAttributeForm: React.FC<ProductAttributeFormProps> = ({
  productAttribute,
  handleAddProductAttribute,
  isEditMode = false,
}) => {
  const [isDisable, setIsDisable] = useState<boolean>(
    isEditMode ? true : false
  );
  const handleSubmit = (value: any) => {
    handleAddProductAttribute(value);
  };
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
              <CustomButton
                title="Cancel"
                onClick={() => setIsDisable(!isDisable)}
              />
            )}
          </>
        )}
      </div>
      <div className="bg-gray-200 py-8 px-2 my-4">
        <Formik
          initialValues={
            productAttribute
              ? { product_attributes: productAttribute }
              : initialValues
          }
          validationSchema={productAttributeValidationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, errors, touched, handleSubmit }) => (
            <form onSubmit={handleSubmit}>
              <FieldArray name="product_attributes">
                {({ push, remove }) => (
                  <>
                    {values.product_attributes.map((attr, index) => (
                      <div key={index}>
                        <div className=" grid grid-cols-3 gap-4" key={index}>
                          <LabelInput
                            label="Size"
                            type="text"
                            name={`product_attributes[${index}].size`}
                            value={attr.size}
                            handleOnChange={handleChange}
                            placeholder="S, M, XL... or 30.31,32,..."
                            isDisabled={isDisable}
                            error={
                              touched.product_attributes?.[index]?.size &&
                              errors.product_attributes?.[index]?.size
                            }
                          />
                          <LabelInput
                            label="Color"
                            type="text"
                            name={`product_attributes[${index}].color`}
                            value={attr.color}
                            handleOnChange={handleChange}
                            placeholder="Black, Green,..."
                            isDisabled={isDisable}
                            error={
                              touched.product_attributes?.[index]?.color &&
                              errors.product_attributes?.[index]?.color
                            }
                          />
                          <LabelInput
                            label="Quantity"
                            type="number"
                            name={`product_attributes[${index}].quantity`}
                            value={attr.quantity}
                            handleOnChange={handleChange}
                            placeholder="1,2,3,4,...."
                            isDisabled={isDisable}
                            error={
                              touched.product_attributes?.[index]?.quantity &&
                              errors.product_attributes?.[index]?.quantity
                            }
                          />
                        </div>
                        {index !== 0 && (
                          <div className="flex justify-end mb-8">
                            <CustomButton
                              title="Remove"
                              isDisable={isDisable}
                              onClick={() => remove(index)}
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
                        onClick={() =>
                          push({ size: "", color: "", quantity: 0 })
                        }
                      />
                    </div>
                  </>
                )}
              </FieldArray>
              {!isDisable && (
                <CustomButton
                  title={`${isEditMode}` ? "Update" : "Submit"}
                  type="submit"
                />
              )}
            </form>
          )}
        </Formik>
      </div>
    </>
  );
};
export default ProductAttributeForm;
