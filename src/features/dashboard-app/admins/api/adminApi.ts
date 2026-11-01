import http from "@/lib/http/client";
import type { AuthUser } from "@/lib/store/authStore";
import type { PaginatedResult } from "@@/lib/types/pagination";


export interface AdminUser extends AuthUser {
  createdAt: string;
}

export interface AdminsListResponse {
  success: boolean;
  data: {
    users: AdminUser[];
    pagination: PaginatedResult<AdminUser>["pagination"];
  };
}

export interface AdminsPage {
  items: AdminUser[];
  pagination: PaginatedResult<AdminUser>["pagination"];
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


export const adminApi = {
  listAdmins: (params: { page: number; limit: number; search: string }) =>
    http.get<AdminsListResponse>("/admin/users", { params }).then((r) => ({
      items: r.data.data.users,
      pagination: r.data.data.pagination,
    })),

  createAdmin: (input: CreateAdminInput) =>
    http.post<CreateAdminResponse>("/admin/users", input).then((r) => r.data),

  deleteAdmin: (id: string) =>
    http.delete<DeleteAdminResponse>(`/admin/users/${encodeURIComponent(id)}`)
      .then((r) => r.data),
};
