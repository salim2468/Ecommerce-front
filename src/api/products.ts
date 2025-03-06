import ProductQueryParams from "../interfaces/productQueryParams";

export const fetchProducts = async (pageParam = 1, params: ProductQueryParams) => {
  console.log('pageParam', pageParam);
  
  const baseUrl = import.meta.env.VITE_BASE_URL;

  const response = await fetch(
    `${baseUrl}/product?page=${pageParam}&category=${params.category}&product-category=${params.productCategory}&keyword=${params.keyword}&count=${params.count}`
  );
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
};

export const fetchProductDetail = async (id:number) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/product/${id}`);
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }

  return response.json();
  };

 export const addProduct = async (payload: any) => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
  
    const response = await fetch(`${baseUrl}/product`, {
      method: "POST",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  
    return response.json();
  };

  export const updateProduct = async (payload: any) => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    
    const response = await fetch(`${baseUrl}/product/${payload.id}`, {
      method: "PUT",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  
    return response.json();
  }

  export const updateProductAttribute = async (payload: any) => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    
    const response = await fetch(`${baseUrl}/product/product-attribute/update`, {
      method: "PUT",
      headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  
    return response.json();
  }