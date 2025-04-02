import { useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";

export const useProductDetail = (id: number) => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["product"],
    queryFn: () => fetchApi(`product/${id}`),
  });
};
