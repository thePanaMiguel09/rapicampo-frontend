export class ApiError extends Error {
    public readonly fieldErrors: Record<string, string[]>;
    public readonly statusCode: number;

    constructor(
        message: string,
        fieldErrors: Record<string, string[]> = {},
        statusCode = 0,
    ) {
        super(message);
        this.name = 'ApiError';
        this.fieldErrors = fieldErrors;
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, ApiError.prototype);
    }

    get hasFieldErrors(): boolean {
        return Object.keys(this.fieldErrors).length > 0;
    }
}