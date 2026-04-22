import axios from "axios";
import toast from "react-hot-toast";
import { getCookie, deleteCookie } from "cookies-next";
import { STATUS_CODES } from "@/utils/statusCode";
import { STATUS_MSG } from "@/utils/statusMsg";

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

// helper functions
const getDeviceId = () => {
  if (typeof window === "undefined") return "server-device";

  let deviceId = localStorage.getItem("device-id");

  if (!deviceId) {
    if (window.crypto?.randomUUID) {
      deviceId = crypto.randomUUID();
    } else {
      deviceId = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
      });
    }

    localStorage.setItem("device-id", deviceId);
  }

  return deviceId;
};

const getDeviceToken = () => {
  return process.env.NEXT_PUBLIC_DEVICE_TOKEN || "abcxyz";
};

//  Create axios instance (NO HEADERS HERE )
export const apiInstance = axios.create({
  baseURL: API_BASE_URL,
});

//  Request interceptor ( MAIN FIX)
apiInstance.interceptors.request.use(
  (config) => {
    //  DO NOT overwrite headers object
    config.headers["Content-Type"] = "application/json";

    //  REQUIRED HEADERS (snake_case)
  config.headers["api-key"] = process.env.NEXT_PUBLIC_API_KEY;
config.headers["device-id"] = getDeviceId();
config.headers["device-type"] = "web";
config.headers["device-token"] = "abcxyz";

    //  auth token
    if (typeof window !== "undefined") {
      const token = getCookie("token");
      if (token) {
        config.headers["access-token"] = token;
      }
    }

  

    return config;
  },
  (error) => Promise.reject(error)
);

//  Response interceptor
apiInstance.interceptors.response.use(
  (response) => {
    const resData = response?.data;
    const code = resData?.code;

    //  Handle SUCCESS (optional toast)
    if (code === STATUS_CODES.SUCCESS) {
      if (resData?.message) {
        toast.success(resData.message);
      }
      return resData;
    }

    // If backend sends non-200 in success block
    if (code && STATUS_MSG[code]) {
      toast.error(STATUS_MSG[code]);
      return Promise.reject(resData);
    }

    return resData;
  },

  (error) => {
    const errData = error?.response?.data;
    const httpStatus = error?.response?.status;
    const backendCode = errData?.code;

    

    //  PRIORITY 1: STATUS_MSG mapping
    if (backendCode && STATUS_MSG[backendCode]) {
      toast.error(STATUS_MSG[backendCode]);
    }
    //  PRIORITY 2: message from backend
    else if (errData?.message) {
      toast.error(errData.message);
    }
    //  PRIORITY 3: validation errors
    else if (Array.isArray(errData?.errors)) {
      errData.errors.forEach((e) => toast.error(e));
    }
    // fallback
    else {
      toast.error("Something went wrong");
    }

    // Auto logout (TOKEN_EXPIRE or 401)
    if (
      httpStatus === 401 ||
      backendCode === STATUS_CODES.TOKEN_EXPIRE
    ) {
      deleteCookie("token");

      setTimeout(() => {
        window.location.href = "/";
      }, 800);
    }

    return Promise.reject(errData || error);
  }
);

//  METHODS
export const getMethod = async (url, params) => {
  return await apiInstance.get(url, { params });
  // return res.data;
};

export const postMethod = async (url, data) => {
  return await apiInstance.post(url, data);
  // return res.data;
};

export const putMethod = async (url, data) => {
  return await apiInstance.put(url, data);
  // return res.data;
};

export const deleteMethod = async (url) => {
  return await apiInstance.delete(url);
  // return res.data;
};