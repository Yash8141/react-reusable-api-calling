import { useState } from "react";
import useSWR from "swr";
import axiosInstance from "../api/axiosInstance";

export const useFetch = (url) => {
  const { data, error } = useSWR(url,axiosInstance);

  if (error) {
    return <div>Failed to load: {error}</div>;
  }
  if (!data) {
    return <div>Loading...</div>;
  }
  return { data };
};
