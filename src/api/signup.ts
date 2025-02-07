export const registerUser = async (data: any) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  
  const response = await fetch(`${baseUrl}/register`,{
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    if(response.status === 422) {
      const errorData = await response.json();
      throw {status: response.status, data: errorData};
    }
    throw new Error("Network response was not ok");
  }

  return response.json();
};