import { useQuery } from "@tanstack/react-query";
import { fetchCategories } from "../api/categories";

export const useCategories = () => {
  
    return useQuery({
      queryKey: ["products"],
      queryFn: () => fetchCategories(),
    });
};