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
  const responseData = await response.json();

  if (!response.ok) {
    throw new Error(responseData.message);
  }
  if(response.status === 200) {
    LocalStorage.setItem('token', responseData.token);
    return responseData.user;
  }
  
  return responseData;
};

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

export const logout = async (): Promise<any> => {
  const baseUrl = import.meta.env.VITE_BASE_URL;
  const token = LocalStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const response = await fetch(`${baseUrl}/logout`,{headers, method: "POST"});

  if (!response.ok) {
    console.log("!response ok, Status: ", response.status);
    throw new Error("Network response was not ok");
  }
  
  if (response.status === 200) {
    const data = await response.json();
    LocalStorage.removeItem("token");
    return data;
  }
  
  return response.json();
};
