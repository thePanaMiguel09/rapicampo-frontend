export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    errors?: Record<string, string[]>;
    timestamp?: string;
    path?: string;
}