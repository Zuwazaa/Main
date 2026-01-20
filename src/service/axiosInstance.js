import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://6909bff31a446bb9cc1fd422.mockapi.io/api/v1",
    headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;