import { useProductCategories } from "../../../hooks/productCategories";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import Loader from "../../../common/Loader/Loader";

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
    mutation.mutate(formData);
  };

  if (isLoading) return <Loader />;
  return (
    <section>
      <div className="max-w-lg mx-auto p-6 text-black">
      <h2 className="text-2xl font-semibold mb-6 text-center">Add Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-gray-700 font-medium mb-2"
          >
            Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="description"
            className="block text-gray-700 font-medium mb-2"
          >
            Description:
          </label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter product description"
            required
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="price"
            className="block text-gray-700 font-medium mb-2"
          >
            Price:
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter price"
            required
          />
        </div>

        <div className="mb-4 flex items-center">
          <label htmlFor="is_new" className="text-gray-700 font-medium mr-2">
            Is New:
          </label>
          <input
            type="checkbox"
            id="is_new"
            name="is_new"
            checked={formData.is_new}
            onChange={handleChange}
            className="h-5 w-5 text-blue-600 focus:ring focus:ring-blue-200 bg-gray-400"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="discount_percent"
            className="block text-gray-700 font-medium mb-2"
          >
            Discount Percent:
          </label>
          <input
            type="number"
            id="discount_percent"
            name="discount_percent"
            value={formData.discount_percentage}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter discount percent"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="category"
            className="block text-gray-700 font-medium mb-2"
          >
            Category:
          </label>
          <input
            type="text"
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter category"
          />
        </div>

        <div className="mb-4">
          <label
            htmlFor="product_category_id"
            className="block text-gray-700 font-medium mb-2"
          >
            Category:
          </label>
          <select
            id="product_category_id"
            name="product_category_id"
            value={formData.product_category_id}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
          >
            <option value="">Select a category</option>
            {data?.map((item: any) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4">
          <label htmlFor="img" className="block text-gray-700 font-medium mb-2">
            Image URL:
          </label>
          <input
            type="url"
            id="img"
            name="img"
            value={formData.img}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
            placeholder="Enter image URL"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-gray-700 focus:outline-none focus:ring focus:ring-blue-200 bg-gray-400"
        >
          Add Product
        </button>
      </form>
    </div>
    </section>
  );
}

const addProduct = async (payload: any) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const response = await fetch(`${baseUrl}/product`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export default AdminAddProductPage;
