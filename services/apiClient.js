import {
  getMethod,
  postMethod,
  putMethod,
  deleteMethod,
} from "./apiInstance";

//  Generic handler
const handleRequest = async (apiCall) => {
  try {
    const response = await apiCall;

    // axios response structure
    return response?.data ?? response;
  } catch (error) {
    console.error("API Error:", error);

    //  better error handling
    const errData =
      error?.response?.data ||
      error?.message ||
      "Something went wrong";

    throw errData;
  }
};

//  METHODS

export const getApi = (endpoint, params = {}) =>
  handleRequest(getMethod(endpoint, params));

export const postApi = (endpoint, data = {}) =>
  handleRequest(postMethod(endpoint, data));

export const putApi = (endpoint, data = {}) =>
  handleRequest(putMethod(endpoint, data));

export const deleteApi = (endpoint) =>
  handleRequest(deleteMethod(endpoint));