import { useMutation, useQuery } from "@tanstack/react-query";
import { addProductComment, fetchProductComments } from "../api/comments";

export const useComments = (productId: number) => {
  return useQuery({
    queryKey: ["comments"],
    queryFn: () => fetchProductComments(productId),
  });
};

export const useCreateComment = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  return useMutation({
    mutationFn: addProductComment,
    onSuccess,
    onError,
  });
};
