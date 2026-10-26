/**
 * Next.js Instrumentation Hook
 * https://nextjs.org/docs/app/building-your-application/optimizing/instrumentation
 *
 * `register()` is called once when the Next.js server starts up (both in
 * development and production). We use it to run one-time server-side
 * initialisation tasks — specifically seeding the first admin account.
 *
 * IMPORTANT: This file must live at the project root (next to package.json)
 * or directly inside `src/` — Next.js picks it up automatically.
 * No additional configuration is needed in next.config.ts for Next.js 15+.
 */
export async function register(): Promise<void> {
  // Only run on the Node.js runtime, not on the Edge runtime.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { seedAdminIfNeeded } = await import("@server/db/seed");
    await seedAdminIfNeeded();
  }
}
