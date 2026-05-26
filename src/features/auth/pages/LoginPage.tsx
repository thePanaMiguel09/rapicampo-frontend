import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IonIcon } from "@ionic/react";
import { eyeOutline, eyeOffOutline, logInOutline } from "ionicons/icons";
import { useState } from "react";
import { loginSchema, type LoginFormValues } from "../schemas/auth.schema";
import { useLogin } from "../hooks/useLogin";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const { execute, loading, error, clearError } = useLogin();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    return (
        <div className="min-h-screen bg-rc-bg flex items-center justify-center p-4">
            <div className="w-full max-w-sm">

                {/* Logo / Marca */}
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-rc-text tracking-tight">
                        Rapicampo
                    </h1>
                    <p className="text-rc-text-soft text-sm mt-1">
                        Bienvenido de vuelta
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-rc-lg shadow-rc-card p-6">

                    {/* Error global */}
                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-rc-md text-red-700 text-sm flex justify-between items-start">
                            <span>{error}</span>
                            <button
                                onClick={clearError}
                                className="ml-2 text-red-400 hover:text-red-600 text-lg leading-none"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    <form onSubmit={handleSubmit(execute)} className="flex flex-col gap-4">

                        {/* Email */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-rc-text">
                                Correo electrónico
                            </label>
                            <input
                                {...register("email")}
                                type="email"
                                autoComplete="email"
                                placeholder="correo@ejemplo.com"
                                className={`w-full px-3 py-2.5 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                    errors.email
                                        ? "border-red-400 focus:ring-red-300"
                                        : "border-zinc-700/40"
                                }`}
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Contraseña */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-rc-text">
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    {...register("password")}
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                    className={`w-full px-3 py-2.5 pr-10 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                        errors.password
                                            ? "border-red-400 focus:ring-red-300"
                                            : "border-zinc-700/40"
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-rc-text-faint hover:text-rc-text transition"
                                    tabIndex={-1}
                                >
                                    <IonIcon
                                        icon={showPassword ? eyeOffOutline : eyeOutline}
                                        className="text-lg"
                                    />
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-xs text-red-500">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Botón */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-1 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-rc-md bg-rc-green text-white font-semibold text-sm hover:opacity-90 active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            ) : (
                                <IonIcon icon={logInOutline} className="text-base" />
                            )}
                            {loading ? "Ingresando…" : "Iniciar sesión"}
                        </button>
                    </form>
                </div>

                {/* Enlace a registro */}
                <p className="text-center text-sm text-rc-text-soft mt-5">
                    ¿No tienes cuenta?{" "}
                    <Link
                        to="/register"
                        className="text-rc-green font-semibold hover:underline"
                    >
                        Regístrate aquí
                    </Link>
                </p>
            </div>
        </div>
    );
}
