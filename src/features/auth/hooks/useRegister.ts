import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@core/auth/useAuth";
import { registerApi } from "../api/auth.api";
import type { RegisterFormValues } from "../schemas/auth.schema";
import type { Usuario } from "@core/auth/auth.types";

interface RegisterState {
    loading: boolean;
    error: string | null;
}

export function useRegister() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [state, setState] = useState<RegisterState>({ loading: false, error: null });

    async function execute(data: RegisterFormValues): Promise<void> {
        setState({ loading: true, error: null });
        try {
            const { confirmPassword: _omit, ...payload } = data;
            const result = await registerApi(payload);

            const usuario: Usuario = {
                userId:   result.user.id,
                email:    result.user.email,
                nombre:   result.user.nombre,
                apellido: result.user.apellido,
                telefono: result.user.telefono,
                rol:      result.user.role,
            };

            login(usuario, result.accessToken, result.refreshToken);
            navigate("/", { replace: true });
        } catch (err: unknown) {
            const message = err instanceof Error ? err.message : "Error al registrarse";
            setState({ loading: false, error: message });
        }
    }

    function clearError() {
        setState((prev) => ({ ...prev, error: null }));
    }

    return { execute, ...state, clearError };
}
