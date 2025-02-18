import LocalStorage from "../utils/localStorage";
import { fetchWithAuth } from "./fetchWithAuth";

export const logout = async (): Promise<any> => {
  const response = await fetchWithAuth("logout", {
    method: "POST",
  });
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
