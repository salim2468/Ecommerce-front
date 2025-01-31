import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";
import ProductQueryParams from "../interfaces/productQueryParams";

export const useProductsInfinteQuery = (params: ProductQueryParams, enabled = true) => {
  console.log("params", params);
  params.count = 5;

  return useInfiniteQuery({
    queryKey: [
      "products",
      params.category,
      params.productCategory,
      params.keyword,
    ],
    queryFn: ({ pageParam = 1 }) => fetchProducts({ pageParam, params }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      console.log("lastPage ", lastPage);
      return lastPage.next_page_url ? lastPage.current_page + 1 : undefined;
    },
    enabled: enabled,
  });
};