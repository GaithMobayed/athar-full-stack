export type authStatusType = "checking" | "authenticated" | "guest";

export type authUserType = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
};

export type authStoreType = {
  status: authStatusType;
  accessToken: string | null;
  expiresAt: number | null;
  lastEmail: string | null;
  user: authUserType | null;
  setSession: (accessToken: string, user: authUserType) => void;
  clearSession: () => void;
  rememberEmail: (email: string) => void;
};
