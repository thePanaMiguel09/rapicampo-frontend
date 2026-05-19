import { Service } from '../schemas/service.schema';
import { EstadoPill } from './EstadoPill';
import { ServiceState } from '../schemas/service.schema';

interface ServiceModalViewProps {
  service: Service;
  onClose: () => void;
}

export const ServiceModalView = ({ service, onClose }: ServiceModalViewProps) => {
  const formatDate = (d: Date | null) =>
    d ? new Date(d).toLocaleDateString('es-CO') : '—';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-rc-slide-up">
        <div className="bg-rc-navy p-5 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">Detalles del Servicio</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl leading-none"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-xs font-bold text-rc-text-soft">Descripción</label>
            <p className="text-sm text-rc-text mt-1">{service.serviceDescription}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-rc-text-soft">Origen</label>
              <p className="text-sm text-rc-text mt-1">{service.originAddress}</p>
            </div>
            <div>
              <label className="text-xs font-bold text-rc-text-soft">Destino</label>
              <p className="text-sm text-rc-text mt-1">{service.destinationAddress}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-rc-text-soft">Tipo de Pago</label>
              <p className="text-sm text-rc-text mt-1">
                {service.payment === 'DINERO' ? 'Efectivo' : 'Trueque'}
              </p>
            </div>
            <div>
              <label className="text-xs font-bold text-rc-text-soft">
                {service.payment === 'DINERO' ? 'Valor' : 'Detalle'}
              </label>
              <p className="text-sm text-rc-text mt-1">
                {service.payment === 'DINERO'
                  ? `$${Number(service.offeredValue).toLocaleString('es-CO')}`
                  : service.exchangeDetail ?? '—'}
              </p>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-rc-text-soft">Estado</label>
            <div className="mt-2">
              <EstadoPill estado={service.serviceState as ServiceState} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs text-rc-text-soft">
            <div>
              <span className="font-bold">Publicado:</span>{' '}
              {formatDate(service.postedDate)}
            </div>
            {service.updatedDate && (
              <div>
                <span className="font-bold">Actualizado:</span>{' '}
                {formatDate(service.updatedDate)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-rc-navy text-white py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};