import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/products";

export const useProducts = (cateogry:string) => {
  console.log('category from useProduct', cateogry);
  
    return useQuery({
      queryKey: ["products", cateogry],
      queryFn: () => fetchProducts(cateogry),
    });
};