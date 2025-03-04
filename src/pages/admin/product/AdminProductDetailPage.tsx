import CustomButton from "../../../common/CustomButton/CustomButton";
import React, { useEffect, useState } from "react";
import LabelInput from "../../../components/LabelInput/LabelInput";
import CustomLabel from "../../../common/CustomLabel/CustomLabel";
import { useParams } from "react-router";
import { useProductDetail } from "../../../hooks/productDetail";
import Loader from "../../../common/Loader/Loader";
import { useProductCategories } from "../../../hooks/productCategories";
import Product from "../../../interfaces/products";
import Spinner from "../../../common/Spinner/Spinner";
import CommentSection from "../../../components/CommentSection/CommentSection";
import RatingSection from "../../../components/RatingSection/RatingSection";
import ProductAttributeForm from "../../../components/Admin/Product/ProductAttributeForm/ProductAttributeForm";
import Tab from "../../../common/Tab/Tab";
import useProductAttributeForm from "../../../hooks/components/useProductAttributeForm";
import { TAB_ITEMS_PRODUCT_DETAIL } from "../../../constants/constants";
import { useMutation } from "@tanstack/react-query";
import { updateProduct } from "../../../api/products";

const AdminProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const [isEditing, setIsEditing] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<number>(0);
  const { data, isLoading } = useProductDetail(Number(id));
  const { data: categoryData, isLoading: isCategoryLoading } =
    useProductCategories();
  const [product, setProduct] = useState<Product>({
    id: 0,
    name: "",
    description: "",
    price: 0,
    is_new: false,
    discount_percentage: 0,
    img: "",
    product_image: [],
    product_attributes: [],
    category: "",
    product_category_id: 0,
    rating: { average: "", rating: { "": "" } },
  });
  const {
    productAttribute,
    setProductAttribute,
    handleAddProductAttribute,
    handleProductAttributeChange,
    handleRemoveProductAttribute,
  } = useProductAttributeForm();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    console.log(`name: ${name} value: ${value}`);

    const updatedValue =
      type === "checkbox"
        ? checked
        : name === "price" ||
          name === "discount_percentage" ||
          name === "product_category"
        ? parseFloat(value)
        : value;
    setProduct({
      ...product,
      [name]: updatedValue,
    });
  };

  const handleSubmit = () => {
    mutation.mutate(product)
  };

  const mutation = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      // queryClient.invalidateQueries(['products']);
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });

  useEffect(() => {
    if (data?.data) {
      setProduct((prevProduct) => ({
        ...prevProduct,
        ...data.data,
        product_image: data.data.product_image || [],
        product_attributes: data.data.product_attributes || [],
        rating: data.data.rating || { average: "", rating: { "": "" } },
      }));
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
            <form onSubmit={handleSubmit}>
              <div className=" grid grid-cols-3 gap-4">
                <LabelInput
                  label="Product Name"
                  type="text"
                  name="name"
                  value={product.name}
                  handleOnChange={handleChange}
                />
                <LabelInput
                  label="Description"
                  type="text"
                  name="description"
                  value={product.description}
                  handleOnChange={handleChange}
                />

                <LabelInput
                  label="Price"
                  type="number"
                  name="price"
                  value={product.price}
                  handleOnChange={handleChange}
                />

                <LabelInput
                  label="Discount Percent"
                  type="number"
                  name="discount_percentage"
                  value={product.discount_percentage}
                  handleOnChange={handleChange}
                />

                <LabelInput
                  label="Category"
                  type="text"
                  name="category"
                  value={product.category}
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
                      value={product.product_category_id}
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
                <LabelInput
                  label="Image URL"
                  type="text"
                  name="img"
                  value={product.img}
                  handleOnChange={handleChange}
                />
                <div className="flex items-center peer-checked:bg-green-400">
                  <CustomLabel label="Is New" htmlFor="is_new" />
                  <input
                    type="checkbox"
                    id="is_new"
                    name="is_new"
                    checked={product.is_new}
                    onChange={handleChange}
                    className="h-5 w-5 ms-3 peer focus:ring focus:ring-gray-500"
                  />
                </div>
              </div>
              <CustomButton title="Update" onClick={handleSubmit} />
            </form>
          )}
          {activeTab === 1 && (
            <>
              <div className="flex justify-end gap-2">
                {isEditing ? (
                  <CustomButton title="Edit" onClick={()=>setIsEditing(!isEditing)} />
                ) : (
                  <>
                    <CustomButton title="Update" onClick={()=>setIsEditing(!isEditing)} />
                    <CustomButton title="Cancel" onClick={()=>setIsEditing(!isEditing)} />
                  </>
                )}
              </div>
              <ProductAttributeForm
                productAttribute={productAttribute}
                handleAddProductAttribute={handleAddProductAttribute}
                handleRemoveProductAttribute={handleRemoveProductAttribute}
                handleProductAttributeChange={handleProductAttributeChange}
                isDisabled={isEditing}
              />
            </>
          )}
          {activeTab === 2 && (
            <>
              <RatingSection rating={product?.rating} />
              <CommentSection productId={Number(id)} />
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AdminProductDetailPage;
