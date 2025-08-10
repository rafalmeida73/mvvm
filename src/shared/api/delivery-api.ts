import axios from "axios";
import { Platform } from "react-native";

export const baseURL = Platform.select({
  ios: "http://localhost:3001",
  android: "http://192.168.1.19:3001",
});

export const deliveryApi = axios.create({
  baseURL,
});
