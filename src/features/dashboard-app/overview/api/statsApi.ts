import http from "@/lib/http/client";
import type { PlatformStats } from "@@/lib/types/stats";

interface StatsResponse {
  success: boolean;
  data: { stats: PlatformStats };
}

export const statsApi = {
  getStats: () =>
    http.get<StatsResponse>("/admin/stats").then((r) => r.data.data.stats),
};
