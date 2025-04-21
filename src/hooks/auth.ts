import { useMutation } from "@tanstack/react-query";
import { login } from "../api/auth";
import { usefetchData } from "../api/fetchData";

export const useLogin = (
  onSuccess?: (data: unknown) => void,
  onError?: (error: unknown) => void
) => {
  return useMutation({
    mutationFn: login,
    onSuccess,
    onError,
  });
};

export const useLogout = (
  onSuccess?: (data: unknown) => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: () =>
      fetchApi(`logout`, {
        method: "POST",
      }),
    onSuccess,
    onError,
  });
};

export const useVerifyOtp = (
  onSuccess?: (data: unknown) => void,
  onError?: (error: unknown) => void
) => {
  const { fetchApi } = usefetchData();

  return useMutation({
    mutationFn: (payload: {otp: number}) => fetchApi('verifyOtp', {
      method: "POST",
      body: JSON.stringify(payload),
    }),
    onSuccess,
    onError,
  });
}
