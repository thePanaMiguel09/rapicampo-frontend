import { useNavigate } from "react-router-dom";
import { useAcceptedServices } from "../hooks/useAcceptedServices";
import AcceptedServiceTable from "../components/AcceptedServiceTable";

export default function AcceptedServicesPage() {
  const navigate = useNavigate();
  const { services, loading, error } = useAcceptedServices();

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
        <AcceptedServiceTable loading={loading} services={services} />
      </div>
    </div>
  );
}
