import { fetchWithAuth } from "./fetchWithAuth";

export const orderProduct = async (paylod:unknown) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const response = await fetch(`${baseUrl}/checkout`, {
    method: 'POST',
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(paylod)
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export const getOrderedProduct = async (): Promise<any> => {
  const response = await fetchWithAuth("order/1", {
    method: "GET",
  });
  if (!response.ok) {
    console.log("!response ok, Status: ", response.status);
    throw new Error("Network response was not ok");
  }
  if (response.status === 200) {
    const data = await response.json();
    return data;
  }
  
  return response.json();
};

