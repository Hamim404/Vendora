"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = {
  customer: {
    id: "user-cust-1",
    name: "Sadia Afrin",
    email: "customer@vendora.bd",
    roles: ["customer"],
    status: "active",
    emailVerified: true,
  },
  vendor: {
    id: "user-vendor-1",
    name: "Arifur Rahman",
    email: "vendor@vendora.bd",
    roles: ["customer", "vendor"],
    status: "active",
    emailVerified: true,
    vendorId: "v-1",
  },
  admin: {
    id: "user-admin-1",
    name: "Tariqul Islam (Admin)",
    email: "admin@vendora.bd",
    roles: ["customer", "admin"],
    status: "active",
    emailVerified: true,
  },
};

function syncAuthCookies(user) {
  if (typeof document === "undefined") return;
  if (!user) {
    document.cookie = "vendora_roles=; path=/; max-age=0";
    document.cookie = "vendora_status=; path=/; max-age=0";
    return;
  }
  document.cookie = `vendora_roles=${user.roles.join(",")}; path=/; max-age=86400`;
  document.cookie = `vendora_status=${user.status}; path=/; max-age=86400`;
}

function getInitialUser() {
  if (typeof window === "undefined") return DEMO_ACCOUNTS.vendor;
  try {
    const saved = localStorage.getItem("vendora_demo_user");
    return saved ? JSON.parse(saved) : DEMO_ACCOUNTS.vendor;
  } catch {
    return DEMO_ACCOUNTS.vendor;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getInitialUser);
  const router = useRouter();

  // useEffect only syncs external cookies (no setState inside)
  useEffect(() => {
    syncAuthCookies(user);
  }, [user]);

  const switchDemoRole = (roleKey) => {
    if (roleKey === "guest") {
      setUser(null);
      localStorage.removeItem("vendora_demo_user");
      syncAuthCookies(null);
      router.push("/");
      router.refresh();
      return;
    }
    const nextUser = DEMO_ACCOUNTS[roleKey];
    if (!nextUser) return;
    setUser(nextUser);
    localStorage.setItem("vendora_demo_user", JSON.stringify(nextUser));
    syncAuthCookies(nextUser);
    router.refresh();
  };

  const logout = () => switchDemoRole("guest");
  const hasRole = (role) => Boolean(user?.roles?.includes(role));

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        hasRole,
        switchDemoRole,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
