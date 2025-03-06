export const fetchProductComments = async (id: number) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const response = await fetch(`${baseUrl}/product/${id}/comment`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export const addProductComment = async (payload: any) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const response = await fetch(`${baseUrl}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};
