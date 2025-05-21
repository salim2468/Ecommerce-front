import { fetchData } from "./fetchData";

export const addProduct = async (payload: any) => {
  const response = await fetchData(`product`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body: payload,
  });

  return response;
};

interface UpdateProductParamsInterface {
  productId: number;
  payload: FormData;
}
export const updateProduct = async ({
  productId,
  payload,
}: UpdateProductParamsInterface) => {
  const response = await fetchData(`product/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      'Accept': "application/json",
    },
    body: JSON.stringify(payload),
  });

  return response.json();
};
