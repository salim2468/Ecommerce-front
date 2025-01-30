import ProductQueryParams from "../interfaces/productQueryParams";

export const fetchProducts = async (params: ProductQueryParams) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const response = await fetch(
    `${baseUrl}/product?category=${params.category}&product-category=${params.productCategory}&keyword=${params.keyword}&count=${params.count}`
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};
