import { useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";

export const useCategories = () => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["products"],
    queryFn: () => fetchApi("category"),
  });
};
