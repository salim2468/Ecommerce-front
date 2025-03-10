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
