import { useAuth } from "@core/auth/useAuth";
import { useState, useEffect, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useUserServices } from "../hooks/useUserServices";
import { ServiceState } from "../types/service.types";
import { Service } from "../interfaces/service";

/* ─── Tipos y Validación con Zod ─── */
const servicioSchema = z
  .object({
    descripcion: z
      .string()
      .min(10, "La descripción debe tener al menos 10 caracteres"),
    origen: z.string().min(5, "La dirección de origen es muy corta"),
    destino: z.string().min(5, "La dirección de destino es muy corta"),
    precio: z.string().min(1, "El precio es obligatorio"),
    tipoPago: z.enum(["DINERO", "TRUEQUE"]),
  })
  .superRefine((data, ctx) => {
    if (
      data.tipoPago === "TRUEQUE" &&
      (!data.precio || data.precio.trim() === "")
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["precio"],
        message: "Los detalles del trueque son obligatorios",
      });
    }
  });

type ServicioForm = z.infer<typeof servicioSchema>;

interface Servicio {
  id: string;
  serviceDescription: string;
  originAddress: string;
  destinationAddress: string;
  offeredValue: string;
  payment: "DINERO" | "TRUEQUE";
  serviceState: keyof typeof ESTADOS;
}

/* ─── Componentes de UI Internos ─── */
const ESTADOS = {
  PUBLICADO: { label: "Pendiente", bg: "bg-amber-100", text: "text-amber-700" },
  ACEPTADO: {
    label: "Aceptado",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
  },
  EN_PROCESO: { label: "En proceso", bg: "bg-blue-100", text: "text-blue-700" },
  COMPLETADO: {
    label: "Completado",
    bg: "bg-emerald-100",
    text: "text-emerald-700",
  },
  CANCELADO: { label: "Cancelado", bg: "bg-red-100", text: "text-red-700" },
};

function EstadoPill({ estado }: { estado: keyof typeof ESTADOS }) {
  const config = ESTADOS[estado] || ESTADOS.PUBLICADO;
  return (
    <span
      className={`${config.bg} ${config.text} px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap`}
    >
      {config.label}
    </span>
  );
}

/* ─── Iconos (SVG) ─── */
const PinIcon = ({ color = "text-rc-green" }: { color?: string }) => (
  <svg
    className={`w-3 h-3 flex-shrink-0 ${color}`}
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
  </svg>
);

const EMPTY_FORM: ServicioForm = {
  descripcion: "",
  origen: "",
  destino: "",
  precio: "",
  tipoPago: "DINERO",
};

export default function PublicServicePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { services, loading, error, refetch } = useUserServices(
    user?.id || "",
    "PUBLICADO",
  );

  // Estados de Modales
  const [modalAgregar, setModalAgregar] = useState(false);
  const [modalEditar, setModalEditar] = useState<Servicio | null>(null);
  const [modalVer, setModalVer] = useState<Service | null>(null);
  const [confirmarBorrar, setConfirmarBorrar] = useState<string | null>(null);
  const [exitoMsg, setExitoMsg] = useState("");

  // const abrirEditar = (s: Servicio) => {
  //   setForm({
  //     descripcion: s.serviceDescription,
  //     origen: s.originAddress,
  //     destino: s.destinationAddress,
  //     precio: s.offeredValue,
  //     tipoPago: s.payment,
  //   });
  //   setModalEditar(s);
  // };

  return (
    <div className="min-h-screen bg-rc-bg p-6 lg:p-10 animate-rc-fade-in">
      {/* Botón Volver */}
      <button
        onClick={() => navigate("/")}
        className="mb-6 flex items-center gap-2 text-sm font-semibold text-rc-text hover:opacity-70 transition-opacity cursor-pointer"
      >
        <span>←</span> Volver al inicio
      </button>

      <div className="max-w-5xl mx-auto">
        <div className="bg-rc-navy rounded-3xl overflow-hidden shadow-rc-card">
          {/* Header de la Tabla */}
          <div className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-white">
              Mis Servicios Solicitados
            </h2>
            <button
              onClick={() => {
                // setForm(EMPTY_FORM);
                // setModalAgregar(true);
                console.log("Modal agregar servicio");
              }}
              className="bg-rc-green text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-rc-btn hover:scale-105 active:scale-95 transition-transform"
            >
              + Agregar Servicio
            </button>
          </div>

          {/* Tabla Content */}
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
                      colSpan={5}
                      className="py-20 text-center text-rc-text-faint italic"
                    >
                      Cargando tus servicios...
                    </td>
                  </tr>
                ) : services.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-20 text-center text-rc-text-faint"
                    >
                      No tienes servicios activos.
                    </td>
                  </tr>
                ) : (
                  services.map((s) => (
                    <tr
                      key={s.id}
                      className="border-b border-rc-border-soft hover:bg-rc-green-muted/30 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-rc-text truncate max-w-[250px]">
                          {s.serviceDescription}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex flex-col gap-1 text-[11px] justify-center italic">
                          <span className="flex items-center gap-1 text-rc-green-dark">
                            <PinIcon /> {s.originAddress}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex flex-col gap-1 text-[11px] justify-center italic">
                          <span className="flex items-center gap-1 text-gray-400">
                            <PinIcon color="text-gray-400" />{" "}
                            {s.destinationAddress}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <p className="text-sm font-black text-rc-text">
                          {s.offeredValue}
                        </p>
                        <span className="text-[10px] text-rc-text-faint uppercase font-bold">
                          {s.payment}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <EstadoPill estado={s.serviceState as ServiceState} />
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => console.log("Botón editar")}
                            className="p-2 bg-rc-navy text-white rounded-lg hover:bg-opacity-80 transition-all shadow-sm"
                          >
                            <EditIcon />
                          </button>
                          <button
                            onClick={() => setModalVer(s)}
                            className="p-2 bg-rc-green text-white rounded-lg hover:bg-opacity-80 transition-all shadow-sm"
                          >
                            <EyeIcon />
                          </button>
                          <button
                            onClick={() => {
                              //setConfirmarBorrar(s.id)
                              console.log(
                                "Modal confirmación eliminar servicio",
                              );
                            }}
                            className="p-2 bg-red-500 text-white rounded-lg hover:bg-opacity-80 transition-all shadow-sm"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Modales ── */}
      {/* {(modalAgregar || modalEditar) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-rc-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl animate-rc-slide-up">
            <div className="bg-rc-navy p-5 flex justify-between items-center">
              <h3 className="text-white font-bold text-lg">
                {modalEditar ? "Editar Servicio" : "Nuevo Servicio"}
              </h3>
              <button
                onClick={() => {
                  setModalAgregar(false);
                  setModalEditar(null);
                }}
                className="text-white/60 hover:text-white"
              >
                ✕
              </button>
            </div>
            <form onSubmit={guardarServicio} className="p-6 space-y-4">
              <FormField
                label="Descripción del servicio"
                name="descripcion"
                form={form}
                setForm={setForm}
                error={errores.descripcion}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  label="Origen"
                  name="origen"
                  form={form}
                  setForm={setForm}
                  error={errores.origen}
                />
                <FormField
                  label="Destino"
                  name="destino"
                  form={form}
                  setForm={setForm}
                  error={errores.destino}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  label={
                    form.tipoPago === "TRUEQUE" ? "Detalle Trueque" : "Precio"
                  }
                  name="precio"
                  form={form}
                  setForm={setForm}
                  error={errores.precio}
                />
                <div>
                  <label className="block text-xs font-bold text-rc-text mb-1 ml-2">
                    Tipo de Pago
                  </label>
                  <select
                    value={form.tipoPago}
                    onChange={(e) =>
                      setForm({ ...form, tipoPago: e.target.value as any })
                    }
                    className="w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 border-transparent focus:border-rc-green transition-all"
                  >
                    <option value="DINERO">Monetario</option>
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
                    : modalEditar
                      ? "Guardar Cambios"
                      : "Publicar Servicio"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalAgregar(false);
                    setModalEditar(null);
                  }}
                  className="flex-1 bg-rc-bg-alt text-rc-text py-3 rounded-full font-bold border border-rc-border-soft"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )} */}

      {/* Modal Éxito */}
      {/* {exitoMsg && (
        <div className="fixed inset-0 z- flex items-center justify-center p-4 bg-black/40 animate-rc-fade-in">
          <div className="bg-white p-8 rounded-3xl max-w-xs w-full text-center shadow-rc-card animate-rc-slide-up">
            <div className="w-16 h-16 bg-rc-green/10 text-rc-green rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              ✓
            </div>
            <p className="font-bold text-rc-text mb-6">{exitoMsg}</p>
            <button
              onClick={() => setExitoMsg("")}
              className="w-full bg-rc-navy text-white py-3 rounded-full font-bold"
            >
              Entendido
            </button>
          </div>
        </div>
      )} */}
    </div>
  );
}

// /* ── Componentes de Soporte ── */
// function FormField({ label, name, form, setForm, error }: any) {
//   return (
//     <div className="space-y-1">
//       <label className="block text-xs font-bold text-rc-text ml-2">
//         {label}
//       </label>
//       <input
//         value={form[name]}
//         onChange={(e) => setForm({ ...form, [name]: e.target.value })}
//         className={`w-full p-3 bg-rc-green-muted rounded-full text-sm outline-none border-2 transition-all ${error ? "border-red-400" : "border-transparent focus:border-rc-green"}`}
//         placeholder={`Ingrese ${label.toLowerCase()}`}
//       />
//       {error && (
//         <p className="text-[10px] text-red-500 font-bold ml-3 italic">
//           ⚠ {error}
//         </p>
//       )}
//     </div>
//   );
// }

// Iconos simplificados
const EditIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);
const EyeIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);
const TrashIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>
);
