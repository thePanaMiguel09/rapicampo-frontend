import { useNavigate } from "react-router-dom";
import { useAcceptServicePage } from "../hooks/useAcceptServicePage";
import { Service, ServiceState } from "../schemas/service.schema";
import { ServiceModalView } from "../components/ServiceModalView";
import { NotificationBanner } from "../components/NotificationBanner";

const ESTADO_CONFIG: Record<
  ServiceState,
  { label: string; className: string }
> = {
  PUBLICADO: {
    label: "Disponible",
    className: "bg-amber-100 text-amber-700",
  },
  ACEPTADO: {
    label: "Aceptado",
    className: "bg-emerald-100 text-emerald-700",
  },
  EN_PROCESO: {
    label: "En proceso",
    className: "bg-blue-100 text-blue-700",
  },
  COMPLETADO: {
    label: "Completado",
    className: "bg-emerald-100 text-emerald-700",
  },
  CANCELADO: { label: "Cancelado", className: "bg-red-100 text-red-600" },
};

function EstadoPill({ estado }: { estado: ServiceState }) {
  const c = ESTADO_CONFIG[estado] ?? ESTADO_CONFIG.PUBLICADO;
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${c.className}`}
    >
      {c.label}
    </span>
  );
}

interface ServiceCardProps {
  service: Service;
  processing: boolean;
  onDetail: () => void;
  onAccept: () => void;
}

function ServiceCard({
  service: s,
  processing,
  onDetail,
  onAccept,
}: ServiceCardProps) {
  return (
    <div className="bg-white border-2 border-rc-navy rounded-rc-lg overflow-hidden shadow-rc-card transition-shadow hover:shadow-rc-card-hover">
      {/* Cabecera */}
      <div className="bg-rc-green p-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full border-2 border-white/70 bg-white/15 flex items-center justify-center">
            <span className="text-xs">👤</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">
              Solicitante
            </p>
            <p className="text-white/80 text-[11px] font-mono">
              {s.requesterUserId.slice(0, 8)}…
            </p>
          </div>
        </div>
        <EstadoPill estado={s.serviceState} />
      </div>

      {/* Cuerpo */}
      <div className="p-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
          Descripción
        </p>
        <p className="font-semibold text-rc-text text-sm mb-4 line-clamp-2">
          {s.serviceDescription}
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Recogida
            </p>
            <p className="text-xs text-rc-green-dark flex items-start gap-1">
              <span className="flex-shrink-0 mt-0.5">📍</span>
              <span className="line-clamp-2">{s.originAddress}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Entrega
            </p>
            <p className="text-xs text-gray-500 flex items-start gap-1">
              <span className="flex-shrink-0 mt-0.5">📍</span>
              <span className="line-clamp-2">{s.destinationAddress}</span>
            </p>
          </div>
        </div>

        {/* Valor ofrecido */}
        <div className="bg-rc-green-muted rounded-rc-sm p-3 mb-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
            Ofrece
          </p>
          <p className="font-extrabold text-2xl text-rc-green leading-tight">
            {s.payment === "DINERO"
              ? `$${Number(s.offeredValue).toLocaleString("es-CO")}`
              : (s.exchangeDetail ?? s.offeredValue)}
          </p>
          <p className="text-[11px] text-rc-text-soft mt-0.5">
            {s.payment === "DINERO" ? "Pago monetario" : "Trueque"}
          </p>
        </div>

        {/* Acciones */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onDetail}
            className="flex-1 py-2 bg-white border border-rc-border-soft rounded-full font-semibold text-xs hover:bg-gray-50 transition-colors"
          >
            👁 Detalle
          </button>
          <button
            type="button"
            onClick={onAccept}
            disabled={processing}
            className="flex-1 py-2 rounded-full font-bold text-xs text-white bg-rc-green disabled:opacity-60 hover:opacity-90 transition-opacity"
          >
            {processing ? "Procesando…" : "✓ Aceptar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AcceptServicePage() {
  const navigate = useNavigate();
  const {
    services,
    loading,
    error,
    processingId,
    detailService,
    openDetail,
    closeDetail,
    handleAccept,
  } = useAcceptServicePage();

  return (
    <div className="min-h-screen bg-rc-bg p-8">
      {/* Notificaciones en tiempo real */}
      <NotificationBanner />

      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-1 font-semibold text-rc-text mb-4 hover:opacity-80 hover:cursor-pointer transition-opacity"
      >
        ← Volver
      </button>

      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-extrabold text-rc-navy">
          Servicios Disponibles
        </h2>
        {!loading && services.length > 0 && (
          <span className="text-sm text-rc-text-soft">
            {services.length} disponible{services.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm border border-red-100">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-rc-text-faint gap-3">
          <div className="w-8 h-8 border-3 border-rc-green border-t-transparent rounded-full animate-spin" />
          <p className="text-sm">Cargando servicios…</p>
        </div>
      ) : services.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-rc-text-faint">
          <p className="text-5xl mb-4">🌾</p>
          <p className="text-lg font-semibold">No hay servicios disponibles</p>
          <p className="text-sm mt-1">Vuelve más tarde o publica uno nuevo</p>
        </div>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-6">
          {services.map((s) => (
            <ServiceCard
              key={s.id}
              service={s}
              processing={processingId === s.id}
              onDetail={() => openDetail(s)}
              onAccept={() => handleAccept(s.id)}
            />
          ))}
        </div>
      )}

      {detailService && (
        <ServiceModalView service={detailService} onClose={closeDetail} />
      )}
    </div>
  );
}
