import { Service } from "../schemas/service.schema";
import { ServiceState } from "../types/service.types";
import { EstadoPill } from "./EstadoPill";
import { PinIcon } from "./icons/PinIcon";
import { EditIcon } from "./icons/EditIcon";
import { EyeIcon } from "./icons/EyeIcon";
import { TrashIcon } from "./icons/TrashIcons";

interface ServiceRowProps {
  service: Service;
  onEdit: (service: Service) => void;
  onView: (service: Service) => void;
  onDelete: (serviceId: string) => void;
}

export const ServiceRow = ({
  service,
  onEdit,
  onView,
  onDelete,
}: ServiceRowProps) => {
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
            onClick={() => onEdit(service)}
            className="p-2 bg-rc-navy text-white rounded-lg hover:bg-opacity-80 hover:cursor-pointer transition-all shadow-sm"
            title="Editar"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onView(service)}
            className="p-2 bg-rc-green text-white rounded-lg hover:bg-opacity-80 hover:cursor-pointer transition-all shadow-sm"
            title="Ver detalles"
          >
            <EyeIcon />
          </button>
          <button
            onClick={() => onDelete(service.id)}
            className="p-2 bg-red-500 text-white rounded-lg hover:bg-opacity-80 hover:cursor-pointer transition-all shadow-sm"
            title="Eliminar"
          >
            <TrashIcon />
          </button>
        </div>
      </td>
    </tr>
  );
};
