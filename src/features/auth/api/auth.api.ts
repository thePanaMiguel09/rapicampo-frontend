import { z } from 'zod';
import api from '@core/api/axios.config';
import { ApiResponseSchema } from '../../services/schemas/service.schema';
import type { LoginFormValues, RegisterFormValues } from '../schemas/auth.schema';

// ─── Schemas de respuesta ────────────────────────────────────────────────────

const AuthUserSchema = z.object({
    id: z.string(),
    email: z.string(),
    nombre: z.string(),
    apellido: z.string(),
    telefono: z.string().nullable(),
    role: z.enum(['ADMIN', 'USUARIO']),
    emailVerified: z.boolean(),
});

const AuthResponseSchema = z.object({
    accessToken: z.string(),
    refreshToken: z.string(),
    user: AuthUserSchema,
});

export type AuthApiResponse = z.infer<typeof AuthResponseSchema>;

// ─── Helper ──────────────────────────────────────────────────────────────────

async function parseAuthResponse(
    promise: Promise<{ data: unknown }>,
): Promise<AuthApiResponse> {
    const { data: raw } = await promise;
    const envelope = ApiResponseSchema(AuthResponseSchema).safeParse(raw);

    if (!envelope.success || !envelope.data.success || !envelope.data.data) {
        throw new Error(
            envelope.success
                ? (envelope.data.error ?? 'Error de autenticación')
                : 'Respuesta inesperada del servidor',
        );
    }

    return envelope.data.data;
}

// ─── Endpoints ───────────────────────────────────────────────────────────────

/** POST /api/auth/login */
export async function loginApi(payload: LoginFormValues): Promise<AuthApiResponse> {
    return parseAuthResponse(api.post('/auth/login', payload));
}

/** POST /api/auth/register */
export async function registerApi(
    payload: Omit<RegisterFormValues, 'confirmPassword'>,
): Promise<AuthApiResponse> {
    return parseAuthResponse(api.post('/auth/register', payload));
}

/** POST /api/auth/logout — fire-and-forget para revocar el refresh token */
export async function logoutApi(refreshToken: string): Promise<void> {
    try {
        await api.post('/auth/logout', { refreshToken });
    } catch {
        // El logout local ya ocurrió; silenciar error de red
    }
}
