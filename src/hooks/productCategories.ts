import { useQuery } from "@tanstack/react-query";

import { usefetchData } from "../api/fetchData";

export const useProductCategories = () => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["productCategories"],
    queryFn: () => fetchApi(`product-category`),
  });
};
