import bcrypt from "bcryptjs";
import { connectToDatabase } from "./mongoose";
import User from "../models/User";

/**
 * Seeds the first admin account when the database has zero admins.
 * Reads credentials from the environment — configure SEED_ADMIN_EMAIL
 * and SEED_ADMIN_PASSWORD in .env.local before first run.
 *
 * Called automatically from src/instrumentation.ts on every server startup.
 * Safe to call multiple times — exits early when an admin already exists.
 */
export async function seedAdminIfNeeded(): Promise<void> {
  const email = process.env.SEED_ADMIN_EMAIL;
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME ?? "Super Admin";

  if (!email || !password) {
    console.warn(
      "⚠️  SEED_ADMIN_EMAIL or SEED_ADMIN_PASSWORD is not set — skipping admin seed."
    );
    return;
  }

  try {
    await connectToDatabase();

    const adminCount = await User.countDocuments({ role: "admin" });

    if (adminCount > 0) {
      console.log("ℹ️  Admin already exists — skipping seed.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    console.log(`✅ Super admin seeded: ${email}`);
  } catch (error) {
    console.error("❌ Failed to seed admin:", error);
    // Do not throw — a seed failure must not crash the application.
  }
}
