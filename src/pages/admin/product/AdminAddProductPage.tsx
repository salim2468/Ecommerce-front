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

const initialProductValues = {
  name: "",
  description: "",
  price: 0,
  is_new: false,
  discount_percentage: 0,
  category: "men",
  product_category_id: 0,
  img: "",
};

const AdminAddProductPage = () => {
  const { data, isLoading } = useProductCategories();
  const [step, setStep] = useState(1);
  const items = ['Step 1', 'Step 2'];
  const [ formData, setFormData ] = useState<FormData | null>(null);
  const onSuccess = () => {
    setStep(2);
  }
  const { mutate } = useAddProduct(onSuccess);

  const handleSubmit = (values: any) => {
    const formData = new FormData();

    formData.append("name", values.name);
    formData.append("description", values.description);
    formData.append("price", String(values.price));
    formData.append("is_new", values.is_new ? "1" : "0");
    formData.append("discount_percentage", String(values.discount_percentage));
    formData.append("category", values.category);
    formData.append("product_category_id", String(values.product_category_id));
    if (values.img instanceof File) {
      formData.append("img", values.img);
    }
    setFormData(formData)
    setStep(2);
  };
  const handleAddProductAttribute = (value: any) => {
    if(formData) {
      const productFormData = formData;
      productFormData.append('product_attributes', JSON.stringify(value.product_attributes));
      mutate(productFormData);
    }

  }

  if (isLoading) return <Loader />;

  return (
    <section>
      <div className="text-black p-4">
        <h2 className="text-xl font-semibold mb-6">Add Product</h2>
        <div className="flex w-full bg-blue-200">
        <Stepper items={items} currentStep={step}/>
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
              setFieldValue,
            }) => (
              <form onSubmit={handleSubmit}>
                <div className=" grid grid-cols-3 gap-4">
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

                  <LabelInput
                    label="Image URL"
                    type="file"
                    name="img"
                    handleOnChange={(e) => {
                      if (e.currentTarget.files) {
                        setFieldValue("img", e.currentTarget.files[0]);
                      }
                    }}
                    handleBlur={handleBlur}
                    error={touched.img && errors.img ? errors.img : null}
                  />
                  <div className="flex items-center peer-checked:bg-green-400">
                    <CustomLabel label="Is New" htmlFor="is_new" />
                    <input
                      type="checkbox"
                      id="is_new"
                      name="is_new"
                      checked={values.is_new}
                      onChange={handleChange}
                      className="h-5 w-5 ms-3 peer focus:ring  focus:ring-gray-500  "
                    />
                  </div>
                </div>
                <CustomButton
                  title="Add Product"
                  type="submit"
                  onClick={() => {}}
                />
              </form>
            )}
          </Formik>
        ) : (
          <ProductAttributeForm handleAddProductAttribute={handleAddProductAttribute} />
        )}
      </div>
    </section>
  );
};


export default AdminAddProductPage;
