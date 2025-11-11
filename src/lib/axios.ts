import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://glowingthing-us.backendless.app",
});
