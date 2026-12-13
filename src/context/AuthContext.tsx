"use client";

import { createContext, useContext, type ReactNode } from "react";
import { createBrowserStore } from "@/lib/browserStore";

// Demo-only auth: any email signs in, and only that email is kept (in this browser).
// Passwords are never stored or checked. Swap for a real auth provider before taking real sign-ups.

type User = { email: string };

type AuthContextValue = {
  user: User | null;
  signIn: (email: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

const userStore = createBrowserStore<User | null>("user", null, (saved) => {
  const email = (saved as Partial<User> | null)?.email;
  return typeof email === "string" && email ? { email } : null;
});

export default function AuthProvider({ children }: { children: ReactNode }) {
  const user = userStore.useValue();

  return (
    <AuthContext.Provider value={{ user, signIn: (email) => userStore.set({ email }), logout: () => userStore.set(null) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
