"use client";

import { createContext, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const AuthContext = createContext(null);

function syncGuardCookies(user) {
  if (typeof document === "undefined") return;
  if (!user) {
    document.cookie = "vendora_roles=; path=/; max-age=0";
    document.cookie = "vendora_status=; path=/; max-age=0";
    return;
  }
  const roles = Array.isArray(user.roles) ? user.roles.join(",") : "customer";
  const status = user.status || "active";
  document.cookie = `vendora_roles=${encodeURIComponent(roles)}; path=/; max-age=604800; SameSite=Lax`;
  document.cookie = `vendora_status=${encodeURIComponent(status)}; path=/; max-age=604800; SameSite=Lax`;
}

export function AuthProvider({ children }) {
  const { data: session, isPending, refetch } = authClient.useSession();
  const router = useRouter();

  const rawUser = session?.user || null;
  const user = rawUser
    ? {
        ...rawUser,
        roles: Array.isArray(rawUser.roles) ? rawUser.roles : ["customer"],
        status: rawUser.status || "active",
      }
    : null;

  useEffect(() => {
    syncGuardCookies(user);
  }, [user]);

  const hasRole = (role) => Boolean(user?.roles?.includes(role));

  // Quick 1-click demo login helper using real Better Auth credentials
  const switchDemoRole = async (roleKey) => {
    const creds = {
      customer: { email: "customer@vendora.bd", password: "Password123!" },
      vendor: { email: "vendor@vendora.bd", password: "Password123!" },
      admin: { email: "admin@vendora.bd", password: "Password123!" },
    }[roleKey];

    if (!creds) return;
    await authClient.signIn.email({
      email: creds.email,
      password: creds.password,
    });
    await refetch();
    router.refresh();
  };

  const logout = async () => {
    await authClient.signOut();
    syncGuardCookies(null);
    router.push("/auth/login");
    router.refresh();
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        isLoading: isPending,
        hasRole,
        switchDemoRole,
        logout,
        refetchSession: refetch,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
