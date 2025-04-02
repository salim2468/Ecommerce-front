import { useInfiniteQuery } from "@tanstack/react-query";
import ProductQueryParams from "../interfaces/productQueryParams";
import { usefetchData } from "../api/fetchData";

export const useProductsInfinteQuery = (
  params: ProductQueryParams,
  enabled = true
) => {
  params.count = 5;
  const { fetchApi } = usefetchData();

  return useInfiniteQuery({
    queryKey: [
      "products",
      params.category,
      params.productCategory,
      params.keyword,
    ],
    queryFn: ({ pageParam = 1 }) =>
      fetchApi(
        `product?page=${pageParam}&category=${params.category}&product-category=${params.productCategory}&keyword=${params.keyword}&count=${params.count}`
      ),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.next_page_url ? lastPage.current_page + 1 : undefined;
    },
    enabled: enabled,
  });
};
