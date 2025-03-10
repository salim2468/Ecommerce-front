import { useMutation } from "@tanstack/react-query";
import { orderProduct } from "../api/orders";

export const useOrderProduct = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  return useMutation({
    mutationFn: orderProduct,
    onSuccess,
    onError,
  });
};
