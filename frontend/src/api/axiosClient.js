import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000/api", // update when backend deployed
});

export default axiosClient;
