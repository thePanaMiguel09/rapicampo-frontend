import { ServiceState } from "../types/service.types";

const ESTADOS = {
  PUBLICADO: { label: "Pendiente", bg: "bg-amber-100", text: "text-amber-700" },
  ACEPTADO: {
    label: "Aceptado",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
  },
  EN_PROCESO: { label: "En proceso", bg: "bg-blue-100", text: "text-blue-700" },
  COMPLETADO: {
    label: "Completado",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
  },
  CANCELADO: { label: "Cancelado", bg: "bg-red-100", text: "text-red-700" },
} as const;

interface EstadoPillProps {
  estado: ServiceState;
}

export const EstadoPill = ({ estado }: EstadoPillProps) => {
  const config = ESTADOS[estado] || ESTADOS.PUBLICADO;

  return (
    <span
      className={`${config.bg} ${config.text} px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap`}
    >
      {config.label}
    </span>
  );
};
