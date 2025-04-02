import { useMutation, useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";
import PlaceOrderPayload from "../interfaces/placeOrderPayloadInterface";

export const usePlaceOrder = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: PlaceOrderPayload) =>
      fetchApi("checkout", {
        method: "POST",
        body: JSON.stringify(payload),
      }),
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
