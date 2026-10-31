export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { seedAdminIfNeeded } = await import("@server/db/seed");
    await seedAdminIfNeeded();
  }
}
