import AsyncStorage from "@react-native-async-storage/async-storage";

export const BASE_URL = "http://192.168.1.63:8000/api"; // sesuaikan IP kamu

export const getHeaders = async () => {
  const token = await AsyncStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: token ? `Bearer ${token}` : "",
  };
};