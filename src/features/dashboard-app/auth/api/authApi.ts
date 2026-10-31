import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";


export interface AuthResponse {
  success: boolean;
  data: {
    accessToken: string;
    user: AuthUser;
  };
}

export interface MeResponse {
  success: boolean;
  data: {
    user: AuthUser & { createdAt: string; updatedAt: string };
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}


export const dashboardAuthApi = {
  adminLogin: (credentials: LoginCredentials) =>
    http
      .post<AuthResponse>("/auth/admin-signin", credentials)
      .then((r) => r.data),

  me: () => http.get<MeResponse>("/admin/me").then((r) => r.data),
};
