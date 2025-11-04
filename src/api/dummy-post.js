import axiosInstance from "./axiosInstance";

export const GetAllPost = async (url) => {
  return axiosInstance.get(url).then((res) => res.data);
};
