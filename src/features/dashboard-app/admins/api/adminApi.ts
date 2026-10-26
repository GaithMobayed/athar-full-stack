import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface AdminUser extends AuthUser {
  createdAt: string;
}

export interface AdminsListResponse {
  success: boolean;
  data: { users: AdminUser[] };
}

export interface CreateAdminResponse {
  success: boolean;
  data: { user: AdminUser };
}

export interface CreateAdminInput {
  name: string;
  email: string;
  password: string;
}

export interface DeleteAdminResponse {
  success: boolean;
  data: { id: string };
}

// ─── API object ───────────────────────────────────────────────────────────────

export const adminApi = {
  /** GET /api/admin/users */
  listAdmins: () =>
    http.get<AdminsListResponse>("/admin/users").then((r) => r.data),

  /** POST /api/admin/users */
  createAdmin: (input: CreateAdminInput) =>
    http.post<CreateAdminResponse>("/admin/users", input).then((r) => r.data),

  /** DELETE /api/admin/users/:id */
  deleteAdmin: (id: string) =>
    http.delete<DeleteAdminResponse>(`/admin/users/${encodeURIComponent(id)}`)
      .then((r) => r.data),
};
