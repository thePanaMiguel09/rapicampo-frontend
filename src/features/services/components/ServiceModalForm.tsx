import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createServiceSchema,
  CreateServiceFormValues,
  Service,
} from "../schemas/service.schema";

interface ServiceModalFormProps {
  service?: Service | null;
  loading: boolean;
  serverError?: string | null;
  onClose: () => void;
  onSubmit: (data: CreateServiceFormValues) => Promise<void>;
}

const DEFAULT_VALUES: CreateServiceFormValues = {
  serviceDescription: "",
  originAddress: "",
  destinationAddress: "",
  payment: "DINERO",
  offeredValue: "",
  exchangeDetail: "",
};

function buildDefaultValues(service?: Service | null): CreateServiceFormValues {
  if (!service) return DEFAULT_VALUES;
  return {
    serviceDescription: service.serviceDescription,
    originAddress: service.originAddress,
    destinationAddress: service.destinationAddress,
    payment: service.payment,
    offeredValue: service.offeredValue,
    exchangeDetail: service.exchangeDetail ?? "",
  };
}

export function ServiceModalForm({
  service,
  loading,
  serverError,
  onClose,
  onSubmit,
}: ServiceModalFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<CreateServiceFormValues>({
    resolver: zodResolver(createServiceSchema),
    defaultValues: buildDefaultValues(service),
  });

  const payment = watch("payment");

  useEffect(() => {
    reset(buildDefaultValues(service));
  }, [service, reset]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-rc-slide-up">
        {/* Cabecera */}
        <div className="bg-rc-navy p-5 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">
            {service ? "Editar Servicio" : "Nuevo Servicio"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl leading-none"
            aria-label="Cerrar"
          >
            ✕
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
          {/* Descripción */}
          <FormField
            label="Descripción del servicio"
            error={errors.serviceDescription?.message}
          >
            <input
              {...register("serviceDescription")}
              placeholder="Describe el servicio que necesitas..."
              className={inputClass(!!errors.serviceDescription)}
            />
          </FormField>

          {/* Origen / Destino */}
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Origen" error={errors.originAddress?.message}>
              <input
                {...register("originAddress")}
                placeholder="Dirección de recogida"
                className={inputClass(!!errors.originAddress)}
              />
            </FormField>
            <FormField
              label="Destino"
              error={errors.destinationAddress?.message}
            >
              <input
                {...register("destinationAddress")}
                placeholder="Dirección de entrega"
                className={inputClass(!!errors.destinationAddress)}
              />
            </FormField>
          </div>

          {/* Tipo de pago / Valor */}
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Tipo de Pago">
              <select
                {...register("payment")}
                className="w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 border-transparent focus:border-rc-green transition-all"
              >
                <option value="DINERO">Monetario</option>
                <option value="TRUEQUE">Trueque</option>
              </select>
            </FormField>
            <FormField
              label={payment === "TRUEQUE" ? "Detalle del Trueque" : "Precio"}
              error={
                payment === "TRUEQUE"
                  ? errors.exchangeDetail?.message
                  : errors.offeredValue?.message
              }
            >
              {payment === "TRUEQUE" ? (
                <input
                  {...register("exchangeDetail")}
                  placeholder="¿Qué ofreces a cambio?"
                  className={inputClass(!!errors.exchangeDetail)}
                />
              ) : (
                <input
                  {...register("offeredValue")}
                  placeholder="Ej: 25000"
                  type="text"
                  inputMode="numeric"
                  className={inputClass(!!errors.offeredValue)}
                />
              )}
            </FormField>
          </div>

          {/* Error del servidor */}
          {serverError && (
            <p className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-medium border border-red-100">
              {serverError}
            </p>
          )}

          {/* Acciones */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-rc-green text-white py-3 rounded-full font-bold hover:opacity-90 disabled:opacity-50 transition-opacity"
            >
              {loading
                ? "Guardando..."
                : service
                  ? "Guardar Cambios"
                  : "Publicar Servicio"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-rc-bg-alt text-rc-text py-3 rounded-full font-bold border border-rc-border-soft hover:bg-gray-100 transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}


interface FormFieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function FormField({ label, error, children }: FormFieldProps) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-bold text-rc-text ml-2">
        {label}
      </label>
      {children}
      {error && (
        <p className="text-[10px] text-red-500 font-bold ml-3 italic">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 transition-all ${
    hasError ? "border-red-400" : "border-transparent focus:border-rc-green"
  }`;
}
