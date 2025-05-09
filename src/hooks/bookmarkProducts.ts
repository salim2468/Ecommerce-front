import { useMutation, useQuery } from "@tanstack/react-query";
import { usefetchData } from "../api/fetchData";

export const useBookMarkProducts = () => {
  const { fetchApi } = usefetchData();

  return useQuery({
    queryKey: ["bookmark"],
    queryFn: () => fetchApi(`bookmark`),
    enabled: true,
  });
};

export default interface BookmarkPayloadInterface {
  product_id : number;
  user_id? : number;
}

export const useStoreBookMarkProducts = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: BookmarkPayloadInterface) =>
      fetchApi(`bookmark`, {
        method: "POST",
        body: JSON.stringify(payload),
      }),
    onSuccess,
    onError,
  });
};

export const useRemoveBookMarkProducts = (
  onSuccess?: () => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (id:number ) =>
      fetchApi(`bookmark/${id}`, {
        method: "DELETE",
      }),
    onSuccess,
    onError,
  });
};