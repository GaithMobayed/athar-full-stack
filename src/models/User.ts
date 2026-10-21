import mongoose, { Document, Model, Schema } from "mongoose";

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserRole = "user" | "admin";

export interface IUser extends Document {
  name: string;
  email: string;
  /** Absent for Google-only accounts */
  password?: string;
  role: UserRole;
  /** Populated when the user signs up / logs in via Google OAuth */
  googleId?: string;
  /**
   * Stores active refresh tokens for this user.
   * Supports multi-device sessions; token rotation removes the old entry
   * and inserts the new one on every refresh call.
   */
  refreshTokens: string[];
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ───────────────────────────────────────────────────────────────────

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"],
      maxlength: [80, "Name must be at most 80 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
      minlength: [8, "Password must be at least 8 characters"],
      select: false, // never returned in queries by default
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    googleId: {
      type: String,
      sparse: true, // allows multiple null values while keeping unique index
      unique: true,
    },
    refreshTokens: {
      type: [String],
      default: [],
      select: false, // never returned in queries by default
    },
  },
  {
    timestamps: true,
  }
);

// ─── Indexes ──────────────────────────────────────────────────────────────────

UserSchema.index({ email: 1 });
UserSchema.index({ googleId: 1 });

// ─── Model ────────────────────────────────────────────────────────────────────

// Prevent model re-compilation during Next.js hot-reloads.
const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) ||
  mongoose.model<IUser>("User", UserSchema);

export default User;
