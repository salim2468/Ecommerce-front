export const fetchCategories = async () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/category`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  
  return response.json();
};