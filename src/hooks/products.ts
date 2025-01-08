import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import FilterProps from "../interfaces/filterProps";

export const useProducts = (params:FilterProps) => {
  console.log('params from useProduct', params.category);
  
    return useQuery({
      queryKey: ["products", params.category, params.productCategory],
      queryFn: () => fetchProducts(params),
      enabled: !!params.category || !!params.productCategory
    });
};