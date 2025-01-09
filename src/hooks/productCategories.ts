import { useQuery } from "@tanstack/react-query";
import { fetchProductCategories } from "../api/productCategories";

export const useProductCategories = () => {
  
    return useQuery({
      queryKey: ["productCategories"],
      queryFn: () => fetchProductCategories(),
    });
};