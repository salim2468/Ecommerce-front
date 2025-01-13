import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import ProductQueryParams from "../interfaces/productQueryParams";

export const useProducts = (params:ProductQueryParams) => {  
    return useQuery({
      queryKey: ["products", params.category, params.productCategory],
      queryFn: () => fetchProducts(params),
      enabled: !!params.category || !!params.productCategory || !!params.count
    });
};