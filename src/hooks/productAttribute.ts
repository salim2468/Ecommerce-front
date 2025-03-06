import { useMutation } from "@tanstack/react-query";
import { updateProductAttribute } from "../api/products";

export const useUpdateProductAttribute = () => {
  return useMutation({
    mutationFn: updateProductAttribute,
    onSuccess: () => {
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });
};
