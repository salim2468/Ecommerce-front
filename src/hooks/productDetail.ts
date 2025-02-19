import { useQuery } from "@tanstack/react-query";
import { fetchProductDetail } from "../api/products";

export const useProductDetail = (id:number) => {
  
    return useQuery({
      queryKey: ["product"],
      queryFn: () => fetchProductDetail(id),
    });
};