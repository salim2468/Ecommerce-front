import { useMutation, useQuery } from "@tanstack/react-query";
import { addProductRating, fetchProductRating } from "../api/ratings";

export const useRatings = (id: number) => {
  return useQuery({
    queryKey: ["ratings"],
    queryFn: () => fetchProductRating(id),
  });
};

export const useCreateRating = (
  onSuccess?: () => void,
  onError?: () => void
) => {
  return useMutation({
    mutationFn: addProductRating,
    onSuccess,
    onError,
  });
};
