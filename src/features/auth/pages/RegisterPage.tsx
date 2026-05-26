import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IonIcon } from "@ionic/react";
import { eyeOutline, eyeOffOutline, personAddOutline } from "ionicons/icons";
import { useState } from "react";
import { registerSchema, type RegisterFormValues } from "../schemas/auth.schema";
import { useRegister } from "../hooks/useRegister";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const { execute, loading, error, clearError } = useRegister();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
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
                        Crea tu cuenta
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

                        {/* Nombre + Apellido */}
                        <div className="grid grid-cols-2 gap-3">
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-rc-text">Nombre</label>
                                <input
                                    {...register("nombre")}
                                    type="text"
                                    autoComplete="given-name"
                                    placeholder="Juan"
                                    className={`w-full px-3 py-2.5 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                        errors.nombre ? "border-red-400" : "border-zinc-700/40"
                                    }`}
                                />
                                {errors.nombre && (
                                    <p className="text-xs text-red-500">{errors.nombre.message}</p>
                                )}
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-medium text-rc-text">Apellido</label>
                                <input
                                    {...register("apellido")}
                                    type="text"
                                    autoComplete="family-name"
                                    placeholder="Pérez"
                                    className={`w-full px-3 py-2.5 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                        errors.apellido ? "border-red-400" : "border-zinc-700/40"
                                    }`}
                                />
                                {errors.apellido && (
                                    <p className="text-xs text-red-500">{errors.apellido.message}</p>
                                )}
                            </div>
                        </div>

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
                                    errors.email ? "border-red-400" : "border-zinc-700/40"
                                }`}
                            />
                            {errors.email && (
                                <p className="text-xs text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Teléfono (opcional) */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-rc-text">
                                Teléfono{" "}
                                <span className="text-rc-text-faint font-normal">(opcional)</span>
                            </label>
                            <input
                                {...register("telefono")}
                                type="tel"
                                autoComplete="tel"
                                placeholder="3001234567"
                                className="w-full px-3 py-2.5 rounded-rc-md border border-zinc-700/40 text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition"
                            />
                        </div>

                        {/* Contraseña */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-rc-text">Contraseña</label>
                            <div className="relative">
                                <input
                                    {...register("password")}
                                    type={showPassword ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="Mínimo 8 caracteres"
                                    className={`w-full px-3 py-2.5 pr-10 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                        errors.password ? "border-red-400" : "border-zinc-700/40"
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

                        {/* Confirmar contraseña */}
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-rc-text">
                                Confirmar contraseña
                            </label>
                            <div className="relative">
                                <input
                                    {...register("confirmPassword")}
                                    type={showConfirm ? "text" : "password"}
                                    autoComplete="new-password"
                                    placeholder="••••••••"
                                    className={`w-full px-3 py-2.5 pr-10 rounded-rc-md border text-sm text-rc-text bg-rc-bg-alt placeholder-rc-text-faint focus:outline-none focus:ring-2 focus:ring-rc-green/50 transition ${
                                        errors.confirmPassword ? "border-red-400" : "border-zinc-700/40"
                                    }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirm((v) => !v)}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-rc-text-faint hover:text-rc-text transition"
                                    tabIndex={-1}
                                >
                                    <IonIcon
                                        icon={showConfirm ? eyeOffOutline : eyeOutline}
                                        className="text-lg"
                                    />
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>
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
                                <IonIcon icon={personAddOutline} className="text-base" />
                            )}
                            {loading ? "Creando cuenta…" : "Crear cuenta"}
                        </button>
                    </form>
                </div>

                {/* Enlace a login */}
                <p className="text-center text-sm text-rc-text-soft mt-5">
                    ¿Ya tienes cuenta?{" "}
                    <Link
                        to="/login"
                        className="text-rc-green font-semibold hover:underline"
                    >
                        Inicia sesión
                    </Link>
                </p>
            </div>
        </div>
    );
}
