import ProductQueryParams from "../interfaces/productQueryParams";
import { fetchData } from "./fetchData";

export const fetchProducts = async (pageParam = 1, params: ProductQueryParams) => {
  const response = await fetchData(
    `product?page=${pageParam}&category=${params.category}&product-category=${params.productCategory}&keyword=${params.keyword}&count=${params.count}`
  );

  return response;
};

export const fetchProductDetail = async (id:number) => {
  const response = await fetchData(`product/${id}`);
  
  return response;
  };

 export const addProduct = async (payload: any) => {
    const response = await fetchData(`product`, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
  
    return response;
  };

  export const updateProduct = async (payload: any) => {
    const response = await fetchData(`product/${payload.id}`, {
      method: "PUT",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
  
    return response.json();
  }

  export const updateProductAttribute = async (payload: any) => {
    const response = await fetch(`product/product-attribute/update`, {
      method: "PUT",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
  
    return response;
  }