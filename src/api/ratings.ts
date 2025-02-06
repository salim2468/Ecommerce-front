export const fetchProductRating = async (id: number) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/rating/${id}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};