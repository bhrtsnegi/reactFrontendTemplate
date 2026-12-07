
export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
  username: string;
  role: "ADMIN" | "STORE_INCHARGE";
}

export interface AuthUser {
  username: string;
  role: "ADMIN" | "STORE_INCHARGE";
}
