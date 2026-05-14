import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "@core/api/axios.config";
import type { Servicio, ServiceState } from "../types/service.types";

const ESTADOS: Record<ServiceState, { label: string; class: string }> = {
  PUBLICADO: { label: "Pendiente", class: "bg-amber-100 text-amber-700" },
  ACEPTADO: { label: "Aceptado", class: "bg-emerald-100 text-emerald-700" },
  EN_PROCESO: { label: "En proceso", class: "bg-blue-100 text-blue-700" },
  COMPLETADO: { label: "Completado", class: "bg-emerald-100 text-emerald-700" },
  CANCELADO: { label: "Cancelado", class: "bg-red-100 text-red-600" },
};

function EstadoPill({ estado }: { estado: ServiceState }) {
  const c = ESTADOS[estado] ?? ESTADOS.PUBLICADO;
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${c.class}`}
    >
      {c.label}
    </span>
  );
}

function ServiceCard({
  s,
  onDetalle,
  onAceptar,
  onDesistir,
  loading,
}: {
  s: Servicio;
  onDetalle: () => void;
  onAceptar: () => void;
  onDesistir: () => void;
  loading: boolean;
}) {
  const isAceptado = s.serviceState === "ACEPTADO";

  return (
    <div className="bg-white border-2 border-rc-navy rounded-rc-lg overflow-hidden shadow-rc-card">
      <div className="bg-rc-green p-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full border-2 border-white/70 bg-white/15 flex items-center justify-center text-white">
            <span className="text-xs">👤</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm leading-tight">
              {s.requester?.nombre ?? "Usuario"}
            </p>
            <p className="text-white/80 text-[11px]">Solicitante</p>
          </div>
        </div>
        <EstadoPill estado={s.serviceState} />
      </div>

      <div className="p-4">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
          Descripción
        </p>
        <p className="font-semibold text-rc-text text-sm mb-4">
          {s.serviceDescription}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Recogida
            </p>
            <p className="text-xs text-rc-green-dark flex items-center gap-1">
              📍 {s.originAddress}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
              Entrega
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              📍 {s.destinationAddress}
            </p>
          </div>
        </div>

        <div className="bg-rc-green-muted rounded-rc-sm p-3 mb-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">
            Ofrece
          </p>
          <p className="font-extrabold text-2xl text-rc-green leading-tight">
            {s.offeredValue}
          </p>
          <p className="text-[11px] text-rc-text-soft mt-0.5">
            {s.payment === "DINERO" ? "Pago monetario" : "Trueque"}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onDetalle}
            className="flex-1 py-2 bg-white border border-rc-border-soft rounded-full font-semibold text-xs hover:bg-gray-50"
          >
            👁 Detalle
          </button>
          <button
            onClick={isAceptado ? onDesistir : onAceptar}
            disabled={loading}
            className={`flex-1 py-2 rounded-full font-bold text-xs text-white ${isAceptado ? "bg-red-500" : "bg-rc-green"} disabled:opacity-70`}
          >
            {isAceptado ? "✕ Desistir" : "✓ Aceptar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AcceptServicePage() {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState<Servicio[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalDetalle, setModalDetalle] = useState<Servicio | null>(null);
  const [procesando, setProcesando] = useState<string | null>(null);

  async function fetchServicios() {
    setLoading(true);
    try {
      const { data } = await api.get<{ data: Servicio[] }>("/services");
      setServicios(
        (data.data ?? []).filter((s) =>
          ["PUBLICADO", "ACEPTADO"].includes(s.serviceState),
        ),
      );
    } catch {
      setServicios([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchServicios();
  }, []);

  async function cambiarEstado(id: string, state: ServiceState) {
    setProcesando(id);
    try {
      await api.put(`/services/${id}`, { serviceState: state });
      await fetchServicios();
    } finally {
      setProcesando(null);
    }
  }

  return (
    <div className="min-h-screen bg-rc-bg p-8">
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-1 font-semibold text-rc-text mb-4 hover:opacity-80"
      >
        ← Volver
      </button>

      <h2 className="text-3xl font-extrabold text-rc-navy mb-6">
        Servicios Disponibles
      </h2>

      {loading ? (
        <p className="text-rc-text-soft">Cargando...</p>
      ) : (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(290px,1fr))] gap-6">
          {servicios.map((s) => (
            <ServiceCard
              key={s.id}
              s={s}
              onDetalle={() => setModalDetalle(s)}
              onAceptar={() => cambiarEstado(s.id, "ACEPTADO")}
              onDesistir={() => cambiarEstado(s.id, "PUBLICADO")}
              loading={procesando === s.id}
            />
          ))}
        </div>
      )}

      {/* (El modal puede seguir una lógica similar usando las mismas clases de Tailwind) */}
    </div>
  );
}
