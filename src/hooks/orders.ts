import { useMutation, useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";
import CartItem from "../interfaces/store/cart/cartItem";

interface PlaceOrderPayload {
  products: CartItem[];
  totalPrice: number;
  totalQuantity: number;
}

export const usePlaceOrder = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload:PlaceOrderPayload) => {
      
      return fetchApi("checkout", {
        method: "POST",
        body: JSON.stringify(payload),
      })},
    onSuccess,
    onError,
  });
};

export const useOrderedProduct = (id: number) => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["order"],
    queryFn: () => fetchApi(`order/${id}`),
    // retry: false,
  });
};
