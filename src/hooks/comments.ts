import { useMutation, useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";
import ReviewPayloadInterface from "../interfaces/reviewPayloadInterface";

export const useComments = (productId: number) => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["comments"],
    queryFn: () => fetchApi(`product/${productId}/comment`),
  });
};

export const useCreateComment = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: ReviewPayloadInterface) =>
      fetchApi(`comment`, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess,
    onError,
  });
};
