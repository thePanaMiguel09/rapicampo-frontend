import { createContext, useState, useEffect, ReactNode } from "react";
import type { AuthContextValue, Usuario } from "./auth.types";
import { logoutApi } from "../../features/auth/api/auth.api";

export const AuthContext = createContext<AuthContextValue | null>(null);

const KEYS = {
    token: "rc_token",
    user: "rc_user",
    refresh: "rc_refresh_token",
} as const;

function parseJwt(token: string): Record<string, unknown> | null {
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
            const savedToken = localStorage.getItem(KEYS.token);
            const savedUser = localStorage.getItem(KEYS.user);

            if (savedToken) {
                let parsedUser: Usuario | null = null;

                if (savedUser) {
                    parsedUser = JSON.parse(savedUser) as Usuario;
                }

                // Reconstruir usuario desde el payload del JWT si falta algún campo
                if (!parsedUser?.userId) {
                    const payload = parseJwt(savedToken);
                    if (payload?.sub) {
                        parsedUser = {
                            userId:   payload.sub as string,
                            email:    (payload.email as string) ?? "",
                            nombre:   (payload.nombre as string) ?? "",
                            apellido: (payload.apellido as string) ?? "",
                            rol:      (payload.role as Usuario["rol"]) ?? "USUARIO",
                            telefono: (payload.telefono as string) ?? null,
                        };
                        localStorage.setItem(KEYS.user, JSON.stringify(parsedUser));
                    }
                }

                if (parsedUser?.userId) {
                    setToken(savedToken);
                    setUser(parsedUser);
                } else {
                    clearSession();
                }
            } else {
                clearSession();
            }
        } catch {
            clearSession();
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => clearSession();
        window.addEventListener("rc:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("rc:unauthorized", handleUnauthorized);
    }, []);

    function clearSession(): void {
        localStorage.removeItem(KEYS.token);
        localStorage.removeItem(KEYS.user);
        localStorage.removeItem(KEYS.refresh);
        setToken(null);
        setUser(null);
    }

    function login(newUser: Usuario, accessToken: string, refreshToken: string): void {
        localStorage.setItem(KEYS.token, accessToken);
        localStorage.setItem(KEYS.user, JSON.stringify(newUser));
        localStorage.setItem(KEYS.refresh, refreshToken);
        setToken(accessToken);
        setUser(newUser);
    }

    function logout(): void {
        const savedRefresh = localStorage.getItem(KEYS.refresh);
        if (savedRefresh) {
            logoutApi(savedRefresh); // fire-and-forget
        }
        clearSession();
    }

    if (loading) return null;

    return (
        <AuthContext.Provider value={{ user, token, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
