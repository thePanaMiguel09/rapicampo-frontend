import { useState, FormEvent } from "react";
import z from "zod";
import { Service } from "../interfaces/service";
import { CreateServiceFormValues, createServiceSchema } from "../schemas/service.schema";

interface ServiceModalFormProps {
  service?: Service | null;
  onClose: () => void;
  onSubmit: (
    data: CreateServiceFormValues,
    serviceId?: string,
  ) => Promise<void>;
}

const EMPTY_FORM: CreateServiceFormValues = {
  serviceDescription: "",
  originAddress: "",
  destinationAddress: "",
  offeredValue: "",
  payment: "DINERO",
};

export const ServiceModalForm = ({
  service,
  onClose,
  onSubmit,
}: ServiceModalFormProps) => {
  const [form, setForm] = useState<CreateServiceFormValues>(() => {
    if (service) {
      return {
        serviceDescription: service.serviceDescription,
        originAddress: service.originAddress,
        destinationAddress: service.destinationAddress,
        offeredValue:
          service.payment === "DINERO"
            ? service.offeredValue
            : service.exchangeDetail || "",
        payment: service.payment,
        exchangeDetail: service.exchangeDetail,
      };
    }
    return EMPTY_FORM;
  });

  const [errores, setErrores] = useState<Record<string, string>>({});
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrores({});

    try {
      createServiceSchema.parse(form);
      setEnviando(true);
      await onSubmit(form, service?.id);
      onClose();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0] as string] = err.message;
          }
        });
        setErrores(newErrors);
      } else {
        setErrores({ servidor: "Error al guardar el servicio" });
      }
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-rc-slide-up">
        <div className="bg-rc-navy p-5 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg">
            {service ? "Editar Servicio" : "Nuevo Servicio"}
          </h3>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white text-2xl"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <FormField
            label="Descripción del servicio"
            name="descripcion"
            value={form.serviceDescription}
            onChange={(value) =>
              setForm({ ...form, serviceDescription: value })
            }
            error={errores.descripcion}
          />

          <div className="grid grid-cols-2 gap-4">
            <FormField
              label="Origen"
              name="origen"
              value={form.originAddress}
              onChange={(value) => setForm({ ...form, originAddress: value })}
              error={errores.origen}
            />
            <FormField
              label="Destino"
              name="destino"
              value={form.destinationAddress}
              onChange={(value) => setForm({ ...form, destinationAddress: value })}
              error={errores.destino}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FormField
              label={form.payment === "TRUEQUE" ? "Detalle Trueque" : "Precio"}
              name="precio"
              value={form.offeredValue}
              onChange={(value) => setForm({ ...form, offeredValue: value })}
              error={errores.precio}
            />
            <div>
              <label className="block text-xs font-bold text-rc-text mb-1 ml-2">
                Tipo de Pago
              </label>
              <select
                value={form.payment}
                onChange={(e) =>
                  setForm({
                    ...form,
                    payment: e.target.value as "DINERO" | "TRUEQUE",
                  })
                }
                className="w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 border-transparent focus:border-rc-green transition-all"
              >
                <option value="CASH">Monetario</option>
                <option value="TRUEQUE">Trueque</option>
              </select>
            </div>
          </div>

          {errores.servidor && (
            <p className="bg-red-50 text-red-600 p-3 rounded-xl text-xs font-medium border border-red-100">
              {errores.servidor}
            </p>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={enviando}
              className="flex-1 bg-rc-green text-white py-3 rounded-full font-bold hover:opacity-90 disabled:opacity-50"
            >
              {enviando
                ? "Guardando..."
                : service
                  ? "Guardar Cambios"
                  : "Publicar Servicio"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-rc-bg-alt text-rc-text py-3 rounded-full font-bold border border-rc-border-soft"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface FormFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const FormField = ({ label, name, value, onChange, error }: FormFieldProps) => {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-bold text-rc-text ml-2">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 transition-all ${
          error ? "border-red-400" : "border-transparent focus:border-rc-green"
        }`}
        placeholder={`Ingrese ${label.toLowerCase()}`}
      />
      {error && (
        <p className="text-[10px] text-red-500 font-bold ml-3 italic">
          ⚠ {error}
        </p>
      )}
    </div>
  );
};
