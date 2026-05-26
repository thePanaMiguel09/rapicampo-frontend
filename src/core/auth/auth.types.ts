export interface Usuario {
    userId: string;
    email: string;
    nombre: string;
    apellido: string;
    telefono: string | null;
    rol: 'USUARIO' | 'ADMIN';
}

export interface AuthState {
    user: Usuario | null;
    token: string | null;
    loading: boolean;
}

export interface AuthContextValue extends AuthState {
    login: (user: Usuario, accessToken: string, refreshToken: string) => void;
    logout: () => void;
}
