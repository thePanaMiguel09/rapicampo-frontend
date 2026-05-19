import { createContext, useState, useEffect, ReactNode } from "react";
import type { AuthContextValue, Usuario } from "../core/auth/auth.types";

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedToken = localStorage.getItem("rc_token");
      const savedUser = localStorage.getItem("rc_user");

      if (savedToken && savedUser) {
        const parsed = JSON.parse(savedUser) as Usuario;

        if (parsed?.userId) {
          setToken(savedToken);
          setUser(parsed);
        } else {
          // Datos corruptos → limpia
          localStorage.removeItem("rc_token");
          localStorage.removeItem("rc_user");
        }
      }
    } catch {
      // JSON inválido u otro error → limpia estado
      localStorage.removeItem("rc_token");
      localStorage.removeItem("rc_user");
    } finally {
      // SIEMPRE desbloquear el render, con o sin sesión
      setLoading(false);
    }
  }, []);

  // ── Listener de logout automático por 401 ─────────────────────────
  useEffect(() => {
    const handleUnauthorized = () => {
      setToken(null);
      setUser(null);
    };

    window.addEventListener("rc:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("rc:unauthorized", handleUnauthorized);
  }, []);

  // ── Funciones públicas ────────────────────────────────────────────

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

  // ── Mientras carga, no renderizamos nada (evita flash con user=null)
  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
