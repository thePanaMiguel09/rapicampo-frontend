import { WsNotification } from "../schemas/service.schema";

export const NOTIFICATION_TYPE_CONFIG: Record<
  WsNotification["type"],
  { icon: string; bg: string; border: string; textColor: string }
> = {
  SERVICE_ACCEPTED: {
    icon: "✅",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    textColor: "text-emerald-800",
  },
  SERVICE_COMPLETED: {
    icon: "🎉",
    bg: "bg-blue-50",
    border: "border-blue-200",
    textColor: "text-blue-800",
  },
  SERVICE_CANCELLED: {
    icon: "❌",
    bg: "bg-red-50",
    border: "border-red-200",
    textColor: "text-red-800",
  },
  SERVICE_IN_PROGRESS: {
    icon: "🔄",
    bg: "bg-amber-50",
    border: "border-amber-200",
    textColor: "text-amber-800",
  },
};
