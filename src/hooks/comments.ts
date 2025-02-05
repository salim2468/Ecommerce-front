import { useQuery } from "@tanstack/react-query";
import { fetchProductComments } from "../api/comments";

export const useComments = (productId:number) => {
    return useQuery({
      queryKey: ["comments"],
      queryFn: () => fetchProductComments(productId),
    });
};