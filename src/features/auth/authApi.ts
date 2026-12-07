
import axiosInstance from "../../api/axiosInstance";
import type { LoginRequest, AuthResponse } from "./authTypes";

export const loginApi = async (
  credentials: LoginRequest
): Promise<AuthResponse> => {
  const response = await axiosInstance.post<AuthResponse>(
    "/auth/login",
    credentials
  );

  return response.data;
};
