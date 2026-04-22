import { postApi } from "./apiClient";
import { API_ENDPOINTS } from "./apiEndpoints";

export const loginUser = async (data) => {
  const res = await postApi(API_ENDPOINTS.AUTH.LOGIN, data);

  //  store token
  if (res?.data?.token) {
    localStorage.setItem("token", res.data.token);
  }

  return res;
};

export const signupUser = async (data) => {
  return await postApi(API_ENDPOINTS.AUTH.SIGNUP, data);
};