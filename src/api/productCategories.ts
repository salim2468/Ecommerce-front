export const fetchProductCategories = async () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/product-category`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
  };