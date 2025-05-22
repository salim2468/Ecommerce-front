import { useMutation, useQuery } from "@tanstack/react-query";
import ProductQueryParams from "../interfaces/productQueryParams";
import { usefetchData } from "../api/fetchData";

export const useProducts = (params: ProductQueryParams, enabled = true) => {
  const { fetchApi } = usefetchData();
  const pageParam = params["page"] ?? 1;

  return useQuery({
    queryKey: [
      "products",
      params.category,
      params.productCategory,
      params.keyword,
      params.page,
    ],
    queryFn: () =>
      fetchApi(
        `product?page=${pageParam}&category=${params.category}&product-category=${params.productCategory}&keyword=${params.keyword}&count=${params.count}`
      ),
    enabled: enabled,
    // (!!params.category ||
    // !!params.productCategory ||
    // !!params.count ||
    // !!params.keyword) && enabled,
  });
};

export const useAddProduct = (
  onSuccess?: (response: unknown) => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();
  return useMutation({
    mutationFn: (payload: any) =>
      fetchApi(`product`, {
        method: "POST",
        body: payload,
      }),
    onSuccess,
    onError,
  });
};

export const useDeleteProduct = (
  onSuccess?: (response: unknown) => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();
  return useMutation({
    mutationFn: (payload: any) =>
      fetchApi(`product/${payload}`, {
        method: "DELETE",
      }),
    onSuccess,
    onError,
  });
};
