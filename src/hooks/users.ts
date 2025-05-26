import { useMutation, useQuery } from "@tanstack/react-query";
import ProductQueryParams from "../interfaces/productQueryParams";
import { usefetchData } from "../api/fetchData";

export const useUsers = (params: ProductQueryParams, enabled = true) => {
  const { fetchApi } = usefetchData();
  const pageParam = params["page"] ?? 1;

  return useQuery({
    queryKey: [
      "users",
      params.keyword = '',
      params.page,
    ],
    queryFn: () =>
      fetchApi(
        `users?page=${pageParam}&keyword=${params.keyword}&count=${params.count}`
      ),
    enabled: enabled,
  });
};

// export const useAddProduct = (
//   onSuccess?: (response: unknown) => void,
//   onError?: (error: unknown) => void
// ) => {
//   const { fetchApi } = usefetchData();
//   return useMutation({
//     mutationFn: (payload: any) =>
//       fetchApi(`product`, {
//         method: "POST",
//         body: payload,
//       }),
//     onSuccess,
//     onError,
//   });
// };

// export const useDeleteProduct = (
//   onSuccess?: (response: unknown) => void,
//   onError?: (error: unknown) => void
// ) => {
//   const { fetchApi } = usefetchData();
//   return useMutation({
//     mutationFn: (payload: any) =>
//       fetchApi(`product/${payload}`, {
//         method: "DELETE",
//       }),
//     onSuccess,
//     onError,
//   });
// };
