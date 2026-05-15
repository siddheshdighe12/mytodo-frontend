import axios from "axios";

import AsyncStorage from "@react-native-async-storage/async-storage";

const API = axios.create({
  baseURL: "http://10.101.172.129:5000/api/",
  timeout: 10000,
});

// REQUEST INTERCEPTOR
API.interceptors.request.use(
  async (config) => {

    const token = await AsyncStorage.getItem("token");

    if (token) {

      config.headers.Authorization =
        `Bearer ${token}`;
    }

    config.headers.Accept = "application/json";

    return config;
  },

  (error) => {
    return Promise.reject(error);
  }
);

export default API;