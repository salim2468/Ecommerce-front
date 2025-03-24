import { useMutation } from "@tanstack/react-query";
import { login } from "../api/auth";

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
