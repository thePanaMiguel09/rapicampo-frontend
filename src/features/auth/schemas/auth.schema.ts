import { z } from 'zod';

export const loginSchema = z.object({
    email: z.string().email('Correo electrónico inválido'),
    password: z.string().min(1, 'La contraseña es requerida'),
});

export const registerSchema = z
    .object({
        email: z.string().email('Correo electrónico inválido'),
        nombre: z.string().min(2, 'Mínimo 2 caracteres'),
        apellido: z.string().min(2, 'Mínimo 2 caracteres'),
        telefono: z.string().optional(),
        password: z.string().min(8, 'Mínimo 8 caracteres'),
        confirmPassword: z.string(),
    })
    .refine((d) => d.password === d.confirmPassword, {
        message: 'Las contraseñas no coinciden',
        path: ['confirmPassword'],
    });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
