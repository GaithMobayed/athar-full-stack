import bcrypt from "bcryptjs";
import type {
  CreateAdminInput,
  UpdateProfileInput,
} from "@/lib/validations/auth";
import type { PaginatedResult } from "@@/lib/types/pagination";
import type { PaginationParams } from "@server/api/pagination";
import { connectToDatabase } from "../db/mongoose";
import User from "../models/User";

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: "admin";
  createdAt: Date;
  updatedAt?: Date;
}

function toAdminUser(user: {
  _id: { toString(): string };
  name: string;
  email: string;
  createdAt: Date;
  updatedAt?: Date;
}, includeUpdatedAt = false): AdminUserRecord {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: "admin",
    createdAt: user.createdAt,
    ...(includeUpdatedAt && user.updatedAt
      ? { updatedAt: user.updatedAt }
      : {}),
  };
}

export async function listAdmins(
  params: PaginationParams,
): Promise<PaginatedResult<AdminUserRecord>> {
  await connectToDatabase();
  const search = params.search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const filter = search
    ? {
        role: "admin" as const,
        $or: [
          { name: new RegExp(search, "i") },
          { email: new RegExp(search, "i") },
        ],
      }
    : { role: "admin" as const };
  const total = await User.countDocuments(filter);
  const totalPages = Math.ceil(total / params.limit);
  const page = Math.min(params.page, Math.max(totalPages, 1));
  const admins = await User.find(filter)
    .select("-password -refreshTokens")
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * params.limit)
    .limit(params.limit)
    .lean();

  return {
    items: admins.map((admin) => toAdminUser(admin)),
    pagination: { page, pageSize: params.limit, total, totalPages },
  };
}

export async function createAdmin(
  input: CreateAdminInput,
): Promise<AdminUserRecord | null> {
  await connectToDatabase();

  const existing = await User.findOne({ email: input.email });
  if (existing) return null;

  const hashedPassword = await bcrypt.hash(input.password, 12);
  const user = await User.create({
    ...input,
    password: hashedPassword,
    role: "admin",
  });

  return toAdminUser(user);
}

export type DeleteAdminResult =
  | { kind: "deleted" }
  | { kind: "not-found" }
  | { kind: "self-delete" }
  | { kind: "last-admin" };

export async function deleteAdmin(
  id: string,
  requesterId: string,
): Promise<DeleteAdminResult> {
  await connectToDatabase();

  if (id === requesterId) return { kind: "self-delete" };

  const admin = await User.findOne({ _id: id, role: "admin" }).select("_id");
  if (!admin) return { kind: "not-found" };

  const adminCount = await User.countDocuments({ role: "admin" });
  if (adminCount <= 1) return { kind: "last-admin" };

  const deleted = await User.findOneAndDelete({
    _id: admin._id,
    role: "admin",
  });
  if (!deleted) return { kind: "not-found" };
  return { kind: "deleted" };
}

export async function getAdminProfile(
  id: string,
): Promise<AdminUserRecord | null> {
  await connectToDatabase();
  const user = await User.findById(id).select("-password -refreshTokens");
  return user ? toAdminUser(user, true) : null;
}

export type UpdateAdminProfileResult =
  | { kind: "updated"; user: AdminUserRecord }
  | { kind: "not-found" }
  | { kind: "email-conflict" };

export async function updateAdminProfile(
  id: string,
  input: UpdateProfileInput,
): Promise<UpdateAdminProfileResult> {
  await connectToDatabase();

  const updates: Record<string, string> = {};
  if (input.name) updates.name = input.name;

  if (input.email) {
    const existing = await User.findOne({
      email: input.email,
      _id: { $ne: id },
    });
    if (existing) return { kind: "email-conflict" };
    updates.email = input.email;
  }

  if (input.password) {
    updates.password = await bcrypt.hash(input.password, 12);
  }

  const user = await User.findByIdAndUpdate(
    id,
    { $set: updates },
    { new: true, runValidators: true },
  ).select("-password -refreshTokens");

  if (!user) return { kind: "not-found" };
  return { kind: "updated", user: toAdminUser(user, true) };
}
