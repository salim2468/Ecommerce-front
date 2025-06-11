import { useProductCategories } from "../../../hooks/productCategories";
import Loader from "../../../common/Loader/Loader";
import LabelInput from "../../../components/LabelInput/LabelInput";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomLabel from "../../../common/CustomLabel/CustomLabel";
import ProductAttributeForm from "../../../components/Admin/Product/ProductAttributeForm/ProductAttributeForm";
import { Formik } from "formik";
import productValidationSchema from "../../../validation/admin/productValidationSchema";
import { useAddProduct } from "../../../hooks/products";
import { useState } from "react";
import Stepper from "../../../common/Stepper/Stepper";
import ProductImage from "../../../components/ProductImage/ProductImage";
import { useAddProductImage } from "../../../hooks/productImage";
import { useNavigate } from "react-router";
import CustomRadioButton from "../../../common/CustomRadioButton/CustomRadioButton";
import { PRODUCT_VISIBILITY } from "../../../constants/productConstants";

const initialProductValues = {
  name: "",
  description: "",
  price: 0,
  is_new: false,
  discount_percentage: 0,
  category: "men",
  product_category_id: 0,
  is_display: "",
};

const AdminAddProductPage = () => {
  const { data, isLoading } = useProductCategories();
  const [step, setStep] = useState(1);
  const items = ["Step 1", "Step 2", "Step 3"];
  const [formData, setFormData] = useState<FormData | null>(null);
  const [productId, setProductId] = useState(0);
  const navigate = useNavigate();

  const { mutate } = useAddProduct((response: any) => {
    setProductId(response?.data.id);
    setStep(3);
  });

  const handleSubmit = (values: any) => {
    const formData = new FormData();
    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("price", String(values.price));
    formData.append("is_new", values.is_new ? "1" : "0");
    formData.append("discount_percentage", String(values.discount_percentage));
    formData.append("category", values.category);
    formData.append("product_category_id", String(values.product_category_id));
    formData.append("is_display", String(values.is_display));
    setFormData(formData);
    setStep(2);
  };
  const handleAddProductAttribute = (value: any) => {
    if (formData) {
      const productFormData = formData;
      productFormData.append(
        "product_attributes",
        JSON.stringify(value.product_attributes)
      );
      mutate(productFormData);
      setStep(3);
    }
  };

  const { mutate: addProductImageMutate } = useAddProductImage(() => {
    navigate("/admin/product");
  });
  const onImageAdd = (selectedImage: string) => {
    const formData = new FormData();
    formData.append("img", selectedImage);
    formData.append("product_id", String(productId));
    addProductImageMutate(formData);
  };

  if (isLoading) return <Loader />;

  return (
    <section>
      <div className="text-black p-4">
        <h2 className="text-xl font-semibold mb-6">Add Product</h2>
        <div className="flex w-full bg-gray-200 mb-4">
          <Stepper items={items} currentStep={step} />
        </div>
        {step === 1 ? (
          <Formik
            initialValues={initialProductValues}
            onSubmit={(values) => handleSubmit(values)}
            validationSchema={productValidationSchema}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <form onSubmit={handleSubmit}>
                <div className=" grid grid-cols-3 gap-4 mb-4">
                  <LabelInput
                    label="Product Name"
                    type="text"
                    name="name"
                    value={values.name}
                    handleOnChange={handleChange}
                    handleBlur={handleBlur}
                    error={touched.name && errors.name ? errors.name : null}
                  />
                  <LabelInput
                    label="Description"
                    type="text"
                    name="description"
                    value={values.description}
                    handleOnChange={handleChange}
                    handleBlur={handleBlur}
                    error={
                      touched.description && errors.description
                        ? errors.description
                        : null
                    }
                  />

                  <LabelInput
                    label="Price"
                    type="number"
                    name="price"
                    value={values.price}
                    handleOnChange={handleChange}
                    handleBlur={handleBlur}
                    error={touched.price && errors.price ? errors.price : null}
                  />

                  <LabelInput
                    label="Discount Percent"
                    type="number"
                    name="discount_percent"
                    value={values.discount_percentage}
                    handleOnChange={handleChange}
                    handleBlur={handleBlur}
                    error={
                      touched.discount_percentage && errors.discount_percentage
                        ? errors.discount_percentage
                        : null
                    }
                  />

                  <LabelInput
                    label="Category"
                    type="text"
                    name="category"
                    value={values.category}
                    handleOnChange={handleChange}
                    handleBlur={handleBlur}
                    error={
                      touched.category && errors.category
                        ? errors.category
                        : null
                    }
                  />

                  <div className="flex flex-col">
                    <CustomLabel
                      label="Category"
                      htmlFor="product_category_id"
                    />
                    <select
                      id="product_category_id"
                      name="product_category_id"
                      value={values.product_category_id}
                      onChange={handleChange}
                      className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 "
                    >
                      <option value={0}>Select a category</option>
                      {data?.map((item: any) => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                    <span className="text-xs text-red-500">
                      {touched.product_category_id && errors.product_category_id
                        ? errors.product_category_id
                        : null}
                    </span>
                  </div>
                  <div className="flex items-center peer-checked:bg-green-400">
                    <CustomLabel label="Is New" htmlFor="is_new" />
                    <input
                      type="checkbox"
                      id="is_new"
                      name="is_new"
                      checked={values.is_new}
                      onChange={handleChange}
                      className="h-5 w-5 ms-3 peer focus:ring focus:ring-gray-500"
                    />
                  </div>
                  <CustomRadioButton
                    items={PRODUCT_VISIBILITY}
                    name="is_display"
                    value={values.is_display}
                    touched={touched.is_display}
                    error={errors.is_display}
                    handleOnChange={handleChange}
                  />
                </div>
                <CustomButton
                  title="Add Product"
                  type="submit"
                  onClick={() => {}}
                />
              </form>
            )}
          </Formik>
        ) : step === 2 ? (
          <ProductAttributeForm
            handleAddProductAttribute={handleAddProductAttribute}
          />
        ) : (
          <ProductImage onImageAdd={onImageAdd} showImageTable={false} />
        )}
      </div>
    </section>
  );
};

export default AdminAddProductPage;
