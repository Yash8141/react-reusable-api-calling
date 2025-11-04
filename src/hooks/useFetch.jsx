import useSWR from "swr";
import axiosInstance from "../api/axiosInstance";

export const useFetch = (url) => {
  const { data, error, isLoading } = useSWR(url, axiosInstance);

  return { data: data, isLoading, isError: error };
};
