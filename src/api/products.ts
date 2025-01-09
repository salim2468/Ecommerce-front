import FilterProps from "../interfaces/filterProps";

export const fetchProducts = async (params:FilterProps) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/product?category=${params.category}&product-category=${params.productCategory}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
  };