import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import ProductQueryParams from "../interfaces/productQueryParams";

export const useProducts = (params: ProductQueryParams) => {
  console.log("params", params);

  return useQuery({
    queryKey: [
      "products",
      params.category,
      params.productCategory,
      params.keyword,
    ],
    queryFn: () => fetchProducts(params),
    enabled:
      !!params.category ||
      !!params.productCategory ||
      !!params.count ||
      !!params.keyword,
  });
};
