import { WsNotification } from "../schemas/service.schema";

export const NOTIFICATION_TYPE_CONFIG: Record<
    WsNotification["type"],
    { icon: string; bg: string; border: string; textColor: string }
> = {
    NUEVA_ACEPTACION: {
        icon: "🔔",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        textColor: "text-emerald-800",
    },
    SERVICIO_ACEPTADO: {
        icon: "✅",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        textColor: "text-emerald-800",
    },
    SERVICIO_EN_PROCESO: {
        icon: "🔄",
        bg: "bg-amber-50",
        border: "border-amber-200",
        textColor: "text-amber-800",
    },
    SERVICIO_COMPLETADO: {
        icon: "🎉",
        bg: "bg-blue-50",
        border: "border-blue-200",
        textColor: "text-blue-800",
    },
    SERVICIO_CANCELADO: {
        icon: "❌",
        bg: "bg-red-50",
        border: "border-red-200",
        textColor: "text-red-800",
    },
    SISTEMA: {
        icon: "ℹ️",
        bg: "bg-zinc-50",
        border: "border-zinc-200",
        textColor: "text-zinc-700",
    },
};
