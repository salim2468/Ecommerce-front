import LocalStorage from "../utils/localStorage";

export const login = async (data: any) => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const response = await fetch(`${baseUrl}/login`,{
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  if(response.status === 200) {
    const data = await response.json();
    LocalStorage.setItem('token', data.token);
    return data.user;
  }
  
  return response.json();
};