export const fetchCategories = async () => {
  const baseUrl = "http://127.0.0.1:8001/api";
  const response = await fetch(`${baseUrl}/category`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  
  return response.json();
};