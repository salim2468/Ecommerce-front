
export const fetchProducts = async () => {
    const baseUrl = "http://127.0.0.1:8001/api";
    // process.env.REACT_APP_API_BASE_URL;
    console.log(baseUrl);
    
    const response = await fetch(`${baseUrl}/product`);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
    
  };