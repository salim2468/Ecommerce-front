import { fetchData } from "./fetchData";

export const fetchCategories = async () => {
  const response = await fetchData("category");

  return response;
};
