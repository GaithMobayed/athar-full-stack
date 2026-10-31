import { useQuery } from "@tanstack/react-query";
import { statsApi } from "../api/statsApi";

export function useStats() {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: statsApi.getStats,
    staleTime: 60_000,
  });
}
