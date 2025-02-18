import LocalStorage from "../utils/localStorage";

export const logout = async () => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const token = LocalStorage.getItem('token');

  if (!token) {
      console.error('No token found. User is not logged in.');
      return;
  }

  const response = await fetch(`${baseUrl}/logout`, {
    method: 'POST',
    headers: { 
      'Content-Type':'application/json',
      'Accept':'application/json',
      'Authorization': `Bearer ${token}`}
  });
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  if(response.status === 200) {
    const data = await response.json();
    LocalStorage.removeItem('token');
    return data;
  }
  
  return response.json();
};