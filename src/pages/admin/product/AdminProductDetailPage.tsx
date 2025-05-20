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
    const formData = new FormData();
    formData.append("_method", "PUT");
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

    mutation.mutate({ productId: Number(id), payload: formData });
  };

  const handleProductAttributeUpdate = (value: any) => {
    updateProductAttributeMutate(value.product_attributes);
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
                initialValues={data?.data}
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
                      {/* <div className="mb-5">
                        <LabelInput
                          label="Image"
                          type="file"
                          name="img"
                          handleOnChange={(e) => {
                            if (e.currentTarget.files) {
                              setFieldValue("img", e.currentTarget.files[0]);
                            }
                          }}
                          handleBlur={handleBlur}
                          error={
                            touched.img && errors.img
                              ? (errors.img as string)
                              : null
                          }
                        />
                        <img src={values.img_url} className="w-52 h-52" />
                      </div> */}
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
            <ProductImage productId={id as string} images={data?.data?.product_image} />
          )}
          {activeTab === 3 && (
            <>
              <RatingSection rating={product?.rating} productId={product?.id} />
              <CommentSection productId={Number(id)} />
            </>
          )}
        </div>
      )}
    </>
  );
};



export default AdminProductDetailPage;
