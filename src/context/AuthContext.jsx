import { createContext, useState, useEffect } from "react";
import { authService } from "../services/auth.service.js";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem("rc_token"));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("rc_token");

    if (savedToken) {
      try {
        const decoded = jwtDecode(savedToken);

        const userData = {
          id: decoded.userId,
          nombre: decoded.nombre,
          rol: decoded.rol,
        };

        localStorage.setItem("rc_user", JSON.stringify(userData));
        setUser(userData);
        setToken(savedToken);
      } catch (error) {
        console.error("Token inválido:", error);
        localStorage.removeItem("rc_token");
        localStorage.removeItem("rc_user");
      }
    }
    setLoading(false);
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
