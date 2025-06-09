import { useMutation, useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";
import PlaceOrderPayload from "../interfaces/placeOrderPayloadInterface";
import { usefetchAdminData } from "../api/fetchAdminData";

export const usePlaceOrder = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: PlaceOrderPayload) =>
      fetchApi("checkout", {
        headers: {
          "Content-Type": "application/json",
        },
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

export const useOrder = (params: any, enabled = true) => {
  const { fetchAdminApi } = usefetchAdminData();
  const pageParam = params["page"] ?? 1;

  return useQuery({
    queryKey: ["orders", params.keyword, params.status, params.page],
    queryFn: () =>
      fetchAdminApi(
        `orders?page=${pageParam}&keyword=${params.keyword}&status=${params.status}&count=${params.count}`
      ),
    enabled: enabled,
  });
};

interface ChangeOrderStatusPayload {
  id: number[];
  status: string;
}
export const useChangeOrderStatus = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchAdminApi } = usefetchAdminData();

  return useMutation({
    mutationFn: (payload: ChangeOrderStatusPayload) =>
      fetchAdminApi(`orders/change-status`, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "PUT",
        body: JSON.stringify(payload),
      }),
    onSuccess,
    onError,
  });
};

export const useGetOrderSummary = (enabled = true) => {
  const { fetchAdminApi } = usefetchAdminData();
  return useQuery({
    queryKey: ["orders-summary"],
    queryFn: () => fetchAdminApi(`orders/summary`),
    enabled: enabled,
  });
};
