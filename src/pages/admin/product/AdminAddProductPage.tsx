import { useProductCategories } from "../../../hooks/productCategories";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Loader from "../../../common/Loader/Loader";
import LabelInput from "../../../components/LabelInput/LabelInput";
import CustomButton from "../../../common/CustomButton/CustomButton";
import CustomLabel from "../../../common/CustomLabel/CustomLabel";
import { addProduct } from "../../../api/products";
import { MdAdd, MdDelete } from "react-icons/md";

interface ProductAttributeInput {
  size: string;
  color: string;
  quantity: number;
}
const AdminAddProductPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    is_new: false,
    discount_percentage: 0,
    category: "men",
    product_category_id: 0,
    img: "",
  });
  
  const defalutProductAttributeValue: ProductAttributeInput = {
    size: "",
    color: "",
    quantity: 0,
  };

  const [productAttribute, setProductAttribute] = useState<
    ProductAttributeInput[]
  >([defalutProductAttributeValue]);

  const { data, isLoading } = useProductCategories();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      // queryClient.invalidateQueries(['products']);
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    const updatedValue =
      type === "checkbox"
        ? checked
        : name === "price" ||
          name === "discount_percentage" ||
          name === "product_category"
        ? parseFloat(value)
        : value;
    setFormData({
      ...formData,
      [name]: updatedValue,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let productData: any = formData;
    productData["product_attributes"] = productAttribute;
    mutation.mutate(formData);
  };

  const handleAddProductAttribute = () => {
    setProductAttribute((prev) => [...prev, defalutProductAttributeValue]);
  };
  const handleRemoveProductAttribute = (removedItemIndex: number) => {
    setProductAttribute((prev) =>
      prev.filter((_, index) => index !== removedItemIndex)
    );
  };

  const handleProductAttributeChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;

    console.log("change", name);
    let updatedAttributes: ProductAttributeInput[] = [...productAttribute];
    updatedAttributes[index] = {
      ...updatedAttributes[index],
      [name]:
        name === "quantity"
          ? value !== ""
            ? parseInt(value, 10)
            : value
          : value, // Convert quantity to number
    };
    setProductAttribute(updatedAttributes);
  };

  if (isLoading) return <Loader />;

  return (
    <section>
      <div className="text-black p-4">
        <h2 className="text-xl font-semibold mb-6">Add Product</h2>
        <form onSubmit={handleSubmit}>
          <div className=" grid grid-cols-3 gap-4">
            <LabelInput
              label="Product Name"
              type="text"
              name="name"
              value={formData.name}
              handleOnChange={handleChange}
            />
            <LabelInput
              label="Description"
              type="text"
              name="description"
              value={formData.description}
              handleOnChange={handleChange}
            />

            <LabelInput
              label="Price"
              type="number"
              name="price"
              value={formData.price}
              handleOnChange={handleChange}
            />

            <LabelInput
              label="Discount Percent"
              type="number"
              name="discount_percent"
              value={formData.discount_percentage}
              handleOnChange={handleChange}
            />

            <LabelInput
              label="Category"
              type="text"
              name="category"
              value={formData.category}
              handleOnChange={handleChange}
              placeholder="men or women"
            />

            <div className="flex flex-col">
              <CustomLabel label="Category" htmlFor="product_category_id" />
              <select
                id="product_category_id"
                name="product_category_id"
                value={formData.product_category_id}
                onChange={handleChange}
                className="bg-white border border-gray-400 min-w-full min-h-100% text-black text-sm focus:outline focus:outline-0 focus:border-gray-900 resize-none p-2 placeholder:text-gray-700 mb-5"
              >
                <option value="">Select a category</option>
                {data?.map((item: any) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <LabelInput
              label="Image URL"
              type="text"
              name="img"
              value={formData.img}
              handleOnChange={handleChange}
            />
            <div className="flex items-center peer-checked:bg-green-400">
              <CustomLabel label="Is New" htmlFor="is_new" />
              <input
                type="checkbox"
                id="is_new"
                name="is_new"
                checked={formData.is_new}
                onChange={handleChange}
                className="h-5 w-5 ms-3 peer focus:ring  focus:ring-gray-500  "
              />
            </div>
          </div>
          <div className="bg-gray-200 py-8 px-2 my-4">
            {productAttribute.map((formItem, index) => (
              <div key={index}>
                <div className=" grid grid-cols-3 gap-4" key={index}>
                  <LabelInput
                    label="Size"
                    type="text"
                    name="size"
                    value={productAttribute[index].size}
                    handleOnChange={(e) =>
                      handleProductAttributeChange(index, e)
                    }
                    placeholder="S, M, XL... or 30.31,32,..."
                  />
                  <LabelInput
                    label="Color"
                    type="text"
                    name="color"
                    value={productAttribute[index].color}
                    handleOnChange={(e) =>
                      handleProductAttributeChange(index, e)
                    }
                    placeholder="Black, Green,..."
                  />
                  <LabelInput
                    label="Quantity"
                    type="number"
                    name="quantity"
                    value={productAttribute[index].quantity}
                    handleOnChange={(e) =>
                      handleProductAttributeChange(index, e)
                    }
                    placeholder="1,2,3,4,...."
                  />
                </div>
                {index !== 0 && (
                  <div className="flex justify-end mb-8">
                    <CustomButton
                      title="Remove"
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
                onClick={handleAddProductAttribute}
              />
            </div>
          </div>

          <CustomButton title="Add Product" type="submit" onClick={() => {}} />
        </form>
      </div>
    </section>
  );
};

export default AdminAddProductPage;
