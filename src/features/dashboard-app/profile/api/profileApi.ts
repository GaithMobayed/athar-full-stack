import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";

export interface ProfileUser extends AuthUser {
  createdAt: string;
  updatedAt: string;
}

interface ProfileResponse {
  success: boolean;
  data: { user: ProfileUser };
}

export interface UpdateProfileInput {
  name?: string;
  email?: string;
  password?: string;
}

export const profileApi = {
  getProfile: () =>
    http.get<ProfileResponse>("/admin/me").then((r) => r.data.data.user),

  updateProfile: (input: UpdateProfileInput) =>
    http
      .patch<ProfileResponse>("/admin/me", input)
      .then((r) => r.data.data.user),
};
