export interface Usuario {
    id: string;
    nombre: string;
    telefono: string;
    rol: 'USUARIO' | 'MODERADOR' | 'ADMIN';
}

export interface AuthState {
    user: Usuario | null;
    token: string | null;
    loading: boolean;
}

export interface AuthContextValue extends AuthState {
    login: (toke: string, user: Usuario) => void;
    logout: () => void;
}