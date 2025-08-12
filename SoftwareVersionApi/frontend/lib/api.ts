import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7283/api", 
});

export const searchSoftwareVersion = async (version: string) => {

  const response = await api.get(`/SoftwareVersion`, {params: {version}});
  return response.data;
};

