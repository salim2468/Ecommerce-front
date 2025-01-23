import { useQuery } from "@tanstack/react-query";
import { fetchProductDetail } from "../api/productDetail";

export const useProductDetail = (id:number) => {
  
    return useQuery({
      queryKey: ["product"],
      queryFn: () => fetchProductDetail(id),
    });
};