import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function signUp(email, password) {
    if (!email || !password) {
      return { success: false, error: "Missing fields" };
    }

    const newUser = { email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);

    return { success: true };
  }

  function login(email, password) {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      return { success: false, error: "No account found" };
    }

    if (
      savedUser.email === email &&
      savedUser.password === password
    ) {
      setUser(savedUser);
      return { success: true };
    }

    return { success: false, error: "Invalid credentials" };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}