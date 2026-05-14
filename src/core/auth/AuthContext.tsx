import { createContext, useState, useEffect, ReactNode } from "react";
import type { AuthContextValue, Usuario } from "./auth.types";

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const savedToken = localStorage.getItem("rc_token");
    const savedUser = localStorage.getItem("rc_user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser) as Usuario);
    }

    setLoading(false);
  }, []);

  function login(user: Usuario, token: string) {
    localStorage.setItem("rc_token", token);
    localStorage.setItem("rc_user", JSON.stringify(user));
    setToken(token);
    setUser(user);
  }

  function logout() {
    localStorage.removeItem("rc_token");
    localStorage.removeItem("rc_user");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
