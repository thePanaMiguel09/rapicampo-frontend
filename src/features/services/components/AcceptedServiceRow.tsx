import { Service, ServiceState } from "../schemas/service.schema";
import { EstadoPill } from "./EstadoPill";
import { EyeIcon } from "./icons/EyeIcon";
import { PinIcon } from "./icons/PinIcon";

const ACTIONABLE_STATES: ServiceState[] = ["ACEPTADO", "EN_PROCESO"];

interface AcceptedServiceRowProps {
  service: Service;
  onView: (service: Service) => void;
  onComplete: (serviceId: string) => void;
  onCancel: (serviceId: string) => void;
}

export default function AcceptedServiceRow({
  service,
  onView,
  onComplete,
  onCancel,
}: AcceptedServiceRowProps) {
  const canAct = ACTIONABLE_STATES.includes(service.serviceState as ServiceState);

  return (
    <tr className="border-b border-rc-border-soft hover:bg-rc-green-muted/30 transition-colors group">
      <td className="px-6 py-4">
        <p className="text-sm font-bold text-rc-text truncate max-w-[250px]">
          {service.serviceDescription}
        </p>
      </td>
      <td className="px-4 py-4">
        <div className="flex flex-col gap-1 text-[11px] justify-center italic">
          <span className="flex items-center gap-1 text-rc-green-dark">
            <PinIcon /> {service.originAddress}
          </span>
        </div>
      </td>
      <td className="px-4 py-4 text-center">
        <div className="flex flex-col gap-1 text-[11px] justify-center italic">
          <span className="flex items-center gap-1 text-gray-400">
            <PinIcon color="text-gray-400" /> {service.destinationAddress}
          </span>
        </div>
      </td>
      <td className="px-4 py-4 text-center">
        <p className="text-sm font-black text-rc-text">
          {service.payment === "DINERO"
            ? `$${Number(service.offeredValue).toLocaleString()}`
            : service.offeredValue}
        </p>
        <span className="text-[10px] text-rc-text-faint uppercase font-bold">
          {service.payment === "DINERO" ? "Efectivo" : "Trueque"}
        </span>
      </td>
      <td className="px-6 py-4">
        <EstadoPill estado={service.serviceState as ServiceState} />
      </td>
      <td className="px-4 py-4 text-center">
        <div className="flex justify-end gap-2">
          <button
            onClick={() => onView(service)}
            className="p-2 bg-rc-green text-white rounded-lg hover:bg-opacity-80 hover:cursor-pointer transition-all shadow-sm"
            title="Ver detalles"
          >
            <EyeIcon />
          </button>

          {canAct && (
            <>
              <button
                onClick={() => onComplete(service.id)}
                className="px-3 py-2 bg-rc-navy text-white text-xs font-bold rounded-lg hover:bg-opacity-80 hover:cursor-pointer transition-all shadow-sm whitespace-nowrap"
                title="Marcar como completado"
              >
                Completar
              </button>
              <button
                onClick={() => onCancel(service.id)}
                className="px-3 py-2 bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-600 hover:cursor-pointer transition-all shadow-sm whitespace-nowrap"
                title="Cancelar servicio"
              >
                Cancelar
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
