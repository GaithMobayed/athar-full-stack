import { withAuth } from "@server/auth/withAuth";
import { ok, serverError } from "@server/api/response";
import { getStats } from "@server/stats/service";

export const dynamic = "force-dynamic";

export const GET = withAuth(async () => {
  try {
    return ok({ stats: await getStats() });
  } catch (error) {
    console.error("[stats] GET /api/admin/stats", error);
    return serverError("تعذّر تحميل الإحصائيات.");
  }
}, "admin");
