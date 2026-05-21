export interface Usuario {
    userId: string;
    nombre: string;
    telefono?: string;
    rol: 'USUARIO' | 'MODERADOR' | 'ADMIN' | 'usuario' | 'moderador' | 'admin';
}

export interface AuthState {
    user: Usuario | null;
    token: string | null;
    loading: boolean;
}

export interface AuthContextValue extends AuthState {
    login: (user: Usuario, token: string) => void;
    logout: () => void;
}
