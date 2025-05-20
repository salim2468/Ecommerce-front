import { useMutation } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";

export const useAddProductImage = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();
  return useMutation({
    mutationFn: (payload: any) =>
      fetchApi(`product-image`, {
        method: "POST",
        body: payload,
      }),
    onSuccess,
    onError,
  });
};

export const useRemoveProductImage = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();
  return useMutation({
    mutationFn: (payload: any) =>
      fetchApi(`product-image/${payload}`, {
        method: "DELETE",
      }),
    onSuccess,
    onError,
  });
};
