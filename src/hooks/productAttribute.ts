import { useMutation } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";
import ProductAttribute from "../interfaces/productAttribute";

export const useUpdateProductAttribute = () => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: ProductAttribute[]) =>
      fetchApi(`product/product-attribute/update`, {
        method: "PUT",
        body: JSON.stringify(payload),
        headers: {
           "Content-Type": "application/json",
        }
      }),
    onSuccess: () => {
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });
};

