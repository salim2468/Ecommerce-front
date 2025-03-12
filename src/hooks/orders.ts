import { useMutation, useQuery } from "@tanstack/react-query";
import { getOrderedProduct, orderProduct } from "../api/orders";

export const usePlaceOrder = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  return useMutation({
    mutationFn: orderProduct,
    onSuccess,
    onError,
  });
};

export const useOrderedProduct = () => {

  return useQuery({
    queryKey: ["order"],
    queryFn: () => getOrderedProduct(),
    // retry: false,
  });
};