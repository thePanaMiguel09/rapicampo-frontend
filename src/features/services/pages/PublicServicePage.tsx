import { useNavigate } from "react-router-dom";
import { usePublicServicePage } from "../hooks/usePublicServicePage";
import { ServiceModalForm } from "../components/ServiceModalForm";
import { ServiceModalView } from "../components/ServiceModalView";
import { ConfirmDeleteModal } from "../components/ConfirmDeleteModal";
import { Successmodal } from "../components/SuccessModal";
import { ServiceTable } from "../components/ServiceTable";
import { NotificationBanner } from "../components/NotificationBanner";
import { Service } from "../schemas/service.schema";

export default function PublicServicePage() {
  const navigate = useNavigate();
  const {
    services,
    loading,
    error,
    modal,
    mutation,
    openCreate,
    openEdit,
    openView,
    openDelete,
    closeModal,
    handleCreate,
    handleUpdate,
    handleDelete,
  } = usePublicServicePage();

  return (
    <div className="min-h-screen bg-rc-bg p-6 lg:p-10 animate-rc-fade-in">
      {/* Notificaciones en tiempo real */}
      <NotificationBanner />

      {/* Navegación */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-rc-text hover:opacity-70 transition-opacity cursor-pointer"
      >
        <span>←</span> Volver al inicio
      </button>

      <div className="max-w-5xl mx-auto">
        <div className="bg-rc-navy rounded-3xl overflow-hidden shadow-rc-card">
          {/* Header */}
          <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-white">
                Mis Servicios Solicitados
              </h2>
              {services.length > 0 && (
                <p className="text-white/50 text-xs mt-0.5">
                  {services.length} servicio{services.length !== 1 ? "s" : ""}
                </p>
              )}
            </div>
            <button
              onClick={openCreate}
              className="bg-rc-green text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-rc-btn hover:scale-105 active:scale-95 hover:cursor-pointer transition-transform"
            >
              + Agregar Servicio
            </button>
          </div>

          {/* Error de carga */}
          {error && (
            <div className="mx-6 mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Tabla */}
          <ServiceTable
            services={services}
            loading={loading}
            onEdit={openEdit}
            onView={openView}
            onDelete={openDelete}
          />
        </div>
      </div>

      {/* ── Modales ── */}

      {modal.type === "create" && (
        <ServiceModalForm
          loading={mutation.state.loading}
          serverError={mutation.state.error}
          onClose={closeModal}
          onSubmit={handleCreate}
        />
      )}

      {modal.type === "edit" && (
        <ServiceModalForm
          service={modal.service}
          loading={mutation.state.loading}
          serverError={mutation.state.error}
          onClose={closeModal}
          onSubmit={handleUpdate}
        />
      )}

      {modal.type === "view" && (
        <ServiceModalView
          service={modal.service as Service}
          onClose={closeModal}
        />
      )}

      {modal.type === "delete" && (
        <ConfirmDeleteModal onConfirm={handleDelete} onCancel={closeModal} />
      )}

      {modal.type === "success" && (
        <Successmodal message={modal.message} onClose={closeModal} />
      )}
    </div>
  );
}
