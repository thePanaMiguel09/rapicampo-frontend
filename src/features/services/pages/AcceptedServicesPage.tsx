import { useNavigate } from "react-router-dom";
import { IonIcon } from "@ionic/react";
import { useAcceptedServicePage } from "../hooks/useAcceptedServicePage";
import AcceptedServiceTable from "../components/AcceptedServiceTable";
import { ServiceModalView } from "../components/ServiceModalView";
import { Successmodal } from "../components/SuccessModal";
import { Service } from "../schemas/service.schema";

// ─── Modal de confirmación genérico ──────────────────────────────────────────

interface ConfirmActionModalProps {
  title: string;
  description: string;
  confirmLabel: string;
  confirmClass: string;
  loading: boolean;
  error: string | null;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmActionModal({
  title,
  description,
  confirmLabel,
  confirmClass,
  loading,
  error,
  onConfirm,
  onCancel,
}: ConfirmActionModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl animate-rc-slide-up">
        <div className="p-8 text-center">
          <h3 className="text-xl font-bold text-rc-text mb-2">{title}</h3>
          <p className="text-sm text-rc-text-soft mb-6">{description}</p>

          {error && (
            <p className="text-xs text-red-500 mb-4 bg-red-50 rounded-xl px-4 py-2">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              onClick={onCancel}
              disabled={loading}
              className="flex-1 bg-rc-bg-alt text-rc-text py-3 rounded-full font-bold border border-rc-border-soft hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              Volver
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className={`flex-1 text-white py-3 rounded-full font-bold transition-colors disabled:opacity-50 ${confirmClass}`}
            >
              {loading ? "Procesando..." : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function AcceptedServicesPage() {
  const navigate = useNavigate();
  const {
    services,
    loading,
    error,
    modal,
    mutationLoading,
    mutationError,
    openView,
    openComplete,
    openCancel,
    closeModal,
    handleComplete,
    handleCancel,
  } = useAcceptedServicePage();

  return (
    <div className="min-h-screen bg-rc-bg p-6 lg:p-10 animate-rc-fade-in">
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-rc-text hover:opacity-70 transition-opacity cursor-pointer"
      >
        <span>←</span> Volver al inicio
      </button>

      <div className="max-w-5xl mx-auto">
        <div className="bg-rc-navy rounded-3xl overflow-hidden shadow-rc-card">
          <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col justify-center">
              <h2 className="text-xl font-bold text-white">
                Mis Servicios Aceptados
              </h2>
              {services.length > 0 && (
                <p className="text-white/50 text-xs mt-0.5">
                  {services.length} servicio{services.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mx-6 mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
            {error}
          </div>
        )}

        <AcceptedServiceTable
          loading={loading}
          services={services}
          onView={openView}
          onComplete={openComplete}
          onCancel={openCancel}
        />
      </div>

      {/* ── Modales ── */}

      {modal.type === "view" && (
        <ServiceModalView
          service={modal.service as Service}
          onClose={closeModal}
        />
      )}

      {modal.type === "complete" && (
        <ConfirmActionModal
          title="¿Marcar como completado?"
          description="Confirma que realizaste el servicio exitosamente. El solicitante será notificado."
          confirmLabel="Completar servicio"
          confirmClass="bg-rc-navy hover:bg-opacity-90"
          loading={mutationLoading}
          error={mutationError}
          onConfirm={handleComplete}
          onCancel={closeModal}
        />
      )}

      {modal.type === "cancel" && (
        <ConfirmActionModal
          title="¿Cancelar el servicio?"
          description="Esta acción no se puede deshacer. El solicitante será notificado de la cancelación."
          confirmLabel="Cancelar servicio"
          confirmClass="bg-red-500 hover:bg-red-600"
          loading={mutationLoading}
          error={mutationError}
          onConfirm={handleCancel}
          onCancel={closeModal}
        />
      )}

      {modal.type === "success" && (
        <Successmodal message={modal.message} onClose={closeModal} />
      )}
    </div>
  );
}
