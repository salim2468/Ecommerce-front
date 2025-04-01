import { useMutation } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";

export const useUpdateProductAttribute = () => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload:any) =>
      fetchApi("product/product-attribute/update", {
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess: () => {
      console.log("Product added successfully");
    },
    onError: (error) => {
      console.error("Error adding product:", error);
    },
  });
};
