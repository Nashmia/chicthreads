"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

// Demo-only auth: the account is kept in this browser's localStorage.
// Not secure — swap for a real auth provider before taking real sign-ups.

type User = { email: string; password: string };
type Result = { success: true } | { success: false; error: string };

type AuthContextValue = {
  user: User | null;
  signUp: (email: string, password: string) => Result;
  login: (email: string, password: string) => Result;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function readSavedUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem("user") ?? "null");
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function signUp(email: string, password: string): Result {
    if (!email || !password) return { success: false, error: "Missing fields" };
    const newUser = { email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
    return { success: true };
  }

  function login(email: string, password: string): Result {
    const savedUser = readSavedUser();
    if (!savedUser) return { success: false, error: "No account found" };
    if (savedUser.email === email && savedUser.password === password) {
      setUser(savedUser);
      return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
  }

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout: () => setUser(null) }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
}
