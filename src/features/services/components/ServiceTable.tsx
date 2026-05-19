import { Service } from "../schemas/service.schema";
import { ServiceRow } from "./ServiceRow";

interface ServiceTableProps {
  services: Service[];
  loading: boolean;
  onEdit: (service: Service) => void;
  onView: (service: Service) => void;
  onDelete: (serviceId: string) => void;
}

export const ServiceTable = ({
  services,
  loading,
  onEdit,
  onView,
  onDelete,
}: ServiceTableProps) => {
  return (
    <div className="bg-white rounded-b-[22px] overflow-x-auto">
      <table className="w-full text-left border-collapse min-w-[800px]">
        <thead>
          <tr className="bg-rc-green-muted border-b border-rc-border-soft text-[11px] tracking-wider font-bold text-rc-text-soft">
            <th className="px-6 py-4">Descripción</th>
            <th className="px-4 py-4 text-center">Recoger en</th>
            <th className="px-4 py-4 text-center">Entregar en</th>
            <th className="px-4 py-4 text-center">Precio</th>
            <th className="px-4 py-4 text-center">Estado</th>
            <th className="px-6 py-4 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={6}
                className="py-20 text-center text-rc-text-faint italic"
              >
                Cargando tus servicios...
              </td>
            </tr>
          ) : services.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-20 text-center text-rc-text-faint">
                No tienes servicios activos.
              </td>
            </tr>
          ) : (
            services.map((service) => (
              <ServiceRow
                key={service.id}
                service={service}
                onEdit={onEdit}
                onView={onView}
                onDelete={onDelete}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};
