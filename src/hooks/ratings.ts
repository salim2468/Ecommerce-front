import { useQuery } from "@tanstack/react-query";
import { fetchProductRating } from "../api/ratings";

export const useRatings = (id: number) => {
  
    return useQuery({
      queryKey: ["ratings"],
      queryFn: () => fetchProductRating(id),
    });
};