import { createContext, useState, useEffect, ReactNode } from "react";
import type { AuthContextValue, Usuario } from "./auth.types";
export const AuthContext = createContext<AuthContextValue | null>(null);

function parseJwt(token: string): any {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("rc_token");
      const savedUser = localStorage.getItem("rc_user");

      if (savedToken) {
        let parsedUser: Usuario | null = null;

        if (savedUser) {
          parsedUser = JSON.parse(savedUser) as Usuario;
        }

        if (!parsedUser || !parsedUser.userId) {
          const payload = parseJwt(savedToken);
          if (payload && payload.userId) {
            parsedUser = {
              userId: payload.userId,
              nombre: payload.nombre,
              rol: payload.rol,
              telefono: payload.telefono ?? null,
            };
            localStorage.setItem("rc_user", JSON.stringify(parsedUser));
          }
        }

        if (parsedUser && parsedUser.userId) {
          setToken(savedToken);
          setUser(parsedUser);
        } else {
          logout();
        }
      } else {
        logout();
      }
    } catch {
      logout();
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => logout();
    window.addEventListener("rc:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("rc:unauthorized", handleUnauthorized);
  }, []);

  function login(newUser: Usuario, newToken: string): void {
    localStorage.setItem("rc_token", newToken);
    localStorage.setItem("rc_user", JSON.stringify(newUser));
    setToken(newToken);
    setUser(newUser);
  }

  function logout(): void {
    localStorage.removeItem("rc_token");
    localStorage.removeItem("rc_user");
    setToken(null);
    setUser(null);
  }

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
