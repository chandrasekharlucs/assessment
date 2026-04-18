import axios from "axios";
import { BASE_URL } from "../API_URL";

export const fetchCharacters = async ({ page, name, status }) => {
  const params = {};

  if (page) params.page = page;
  if (name) params.name = name;
  if (status) params.status = status;

  const response = await axios.get(BASE_URL, { params });
  return response.data;
};
