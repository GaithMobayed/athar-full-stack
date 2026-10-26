import { create } from "zustand";
import { authStoreType, authUserType } from "./config";

export type AuthUser = authUserType;

function getExpFromJwt(token: string): number | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return typeof payload.exp === "number" ? payload.exp * 1000 : null;
  } catch {
    return null;
  }
}

export const useAuthStore = create<authStoreType>()((set) => ({
  status: "checking",
  accessToken: null,
  expiresAt: null,
  lastEmail: null,
  user: null,

  setSession: (accessToken, user) =>
    set({
      status: "authenticated",
      accessToken,
      expiresAt: getExpFromJwt(accessToken),
      user,
    }),

  clearSession: () =>
    set((state) => ({
      status: "guest",
      accessToken: null,
      expiresAt: null,
      user: null,
      lastEmail: state.lastEmail,
    })),

  rememberEmail: (email) => set({ lastEmail: email }),
}));
