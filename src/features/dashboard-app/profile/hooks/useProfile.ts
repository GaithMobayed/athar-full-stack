import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileApi, type UpdateProfileInput } from "../api/profileApi";
import { ME_QUERY_KEY } from "@/dashboard-app/auth/hooks/useMe";
import { useAuthStore } from "@/lib/store/authStore";

const PROFILE_KEY = ["admin", "profile"] as const;

export function useProfile() {
  return useQuery({
    queryKey: PROFILE_KEY,
    queryFn: profileApi.getProfile,
    staleTime: 5 * 60_000,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  const setSession = useAuthStore((s) => s.setSession);
  const accessToken = useAuthStore((s) => s.accessToken);

  return useMutation({
    mutationFn: (input: UpdateProfileInput) => profileApi.updateProfile(input),
    onSuccess: (updatedUser) => {
      if (accessToken) {
        setSession(accessToken, {
          id: updatedUser.id,
          name: updatedUser.name,
          email: updatedUser.email,
          role: updatedUser.role,
        });
      }
      void queryClient.invalidateQueries({ queryKey: PROFILE_KEY });
      void queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY });
    },
  });
}
