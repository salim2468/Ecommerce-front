import { fetchData } from "./fetchData";

export const orderProduct = async (paylod: unknown) => {
  const response = await fetchData("checkout", {
    method: "POST",
    body: JSON.stringify(paylod),
  });

  return response;
};

export const getOrderedProduct = async (): Promise<any> => {
  const response = await fetchData("order/1", {
    method: "GET",
  });
  
  return response;
};
