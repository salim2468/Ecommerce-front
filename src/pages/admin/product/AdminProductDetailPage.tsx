import CustomButton from "../../../common/CustomButton/CustomButton";
import React, { useEffect, useState } from "react";
import LabelInput from "../../../components/LabelInput/LabelInput";
import CustomLabel from "../../../common/CustomLabel/CustomLabel";
import { useParams } from "react-router";
import { useProductDetail } from "../../../hooks/productDetail";
import Loader from "../../../common/Loader/Loader";
import { useProductCategories } from "../../../hooks/productCategories";
import Spinner from "../../../common/Spinner/Spinner";
import CommentSection from "../../../components/CommentSection/CommentSection";
import RatingSection from "../../../components/RatingSection/RatingSection";
import ProductAttributeForm from "../../../components/Admin/Product/ProductAttributeForm/ProductAttributeForm";
import Tab from "../../../common/Tab/Tab";
import useProductAttributeForm from "../../../hooks/components/useProductAttributeForm";
import { TAB_ITEMS_PRODUCT_DETAIL } from "../../../constants/constants";
import { useMutation } from "@tanstack/react-query";
import { updateProduct } from "../../../api/products";
import { useUpdateProductAttribute } from "../../../hooks/productAttribute";
import { Formik } from "formik";
import productValidationSchema from "../../../validation/admin/productValidationSchema";
import ProductImage from "../../../components/ProductImage/ProductImage";
import { useAddProductImage } from "../../../hooks/productImage";
import CustomRadioButton from "../../../common/CustomRadioButton/CustomRadioButton";
import { PRODUCT_VISIBILITY } from "../../../constants/productConstants";

const AdminProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<number>(0);
  const { data, isLoading } = useProductDetail(Number(id));
  const { data: categoryData, isLoading: isCategoryLoading } =
    useProductCategories();
  const { mutate: updateProductAttributeMutate } = useUpdateProductAttribute();
  const { productAttribute, setProductAttribute } = useProductAttributeForm(
    data?.data.id
  );

  const mutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });

  const handleSubmit = (values: any) => {
    mutation.mutate({ productId: Number(id), payload: values });
  };

  const handleProductAttributeUpdate = (value: any) => {
    updateProductAttributeMutate(value.product_attributes);
  };

  const { mutate: addProductImageMutate } = useAddProductImage();
  const onImageAdd = (selectedImage: string) => {
    const formData = new FormData();
    formData.append("img", selectedImage);
    formData.append("product_id", String(id));
    addProductImageMutate(formData);
  };

  useEffect(() => {
    if (data?.data) {
      setProductAttribute(data.data.product_attributes);
    }
  }, [data]);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <div className="text-black p-4">
          <h2 className="text-xl font-semibold mb-4">Product Detail</h2>
          <Tab
            tabItems={TAB_ITEMS_PRODUCT_DETAIL}
            activeTab={activeTab}
            onTabClick={(index) => setActiveTab(index)}
          />
          {activeTab === 0 && (
            <>
              <Formik
                initialValues={{
                  ...data?.data,
                  is_display: data?.data?.is_display === 1 ? "true" : "false",
                }}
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
                    <div className=" grid grid-cols-3 gap-4 mb-5">
                      <LabelInput
                        label="Product Name"
                        type="text"
                        name="name"
                        value={values.name}
                        handleOnChange={handleChange}
                        handleBlur={handleBlur}
                        error={
                          touched.name && errors.name
                            ? (errors.name as string)
                            : null
                        }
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
                            ? (errors.description as string)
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
                        error={
                          touched.price && errors.price
                            ? (errors.price as string)
                            : null
                        }
                      />

                      <LabelInput
                        label="Discount Percent"
                        type="number"
                        name="discount_percentage"
                        value={values.discount_percentage}
                        handleOnChange={handleChange}
                        handleBlur={handleBlur}
                        error={
                          touched.discount_percentage &&
                          errors.discount_percentage
                            ? (errors.discount_percentage as string)
                            : null
                        }
                      />

                      <LabelInput
                        label="Category"
                        type="text"
                        name="category"
                        value={values.category}
                        handleOnChange={handleChange}
                        placeholder="men or women"
                      />

                      {isCategoryLoading ? (
                        <div className="flex flex-col justify-center">
                          <Spinner />
                        </div>
                      ) : (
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
                            className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 mb-5"
                          >
                            <option value="">Select a category</option>
                            {categoryData?.map((item: any) => (
                              <option key={item.id} value={item.id}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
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
                        handleOnChange={handleChange}
                      />
                    </div>
                    <CustomButton title="Update" type="submit" />
                  </form>
                )}
              </Formik>
            </>
          )}
          {activeTab === 1 && (
            <ProductAttributeForm
              productAttribute={productAttribute}
              handleAddProductAttribute={handleProductAttributeUpdate}
              isEditMode={true}
            />
          )}
          {activeTab === 2 && (
            <ProductImage
              images={data?.data?.product_images}
              onImageAdd={onImageAdd}
            />
          )}
          {activeTab === 3 && (
            <>
              <RatingSection rating={data?.data.rating} />
              <CommentSection productId={Number(id)} />
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AdminProductDetailPage;
