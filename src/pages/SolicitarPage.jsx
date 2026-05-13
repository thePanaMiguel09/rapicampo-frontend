import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'

/* ─── Validación con Zod ─── */
const servicioSchema = z.object({
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  origen:      z.string().min(5,  'La dirección de origen es muy corta'),
  destino:     z.string().min(5,  'La dirección de destino es muy corta'),
  precio:      z.string().min(1,  'El precio es obligatorio'),
  tipoPago:    z.enum(['DINERO', 'TRUEQUE']),
}).superRefine((data, ctx) => {
  if (data.tipoPago === 'TRUEQUE' && (!data.precio || data.precio.trim() === '')) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['precio'],
      message: 'Los detalles del trueque son obligatorios',
    })
  }
})

/* ─── Iconos ─── */
function EditIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
    </svg>
  )
}
function EyeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
    </svg>
  )
}
function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="white">
      <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
    </svg>
  )
}
function PinIcon({ color = '#22c55e' }) {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  )
}

/* ─── Estado badge ─── */
const ESTADOS = {
  PUBLICADO:  { label: 'Pendiente',  bg: '#fef3c7', color: '#d97706' },
  ACEPTADO:   { label: 'Aceptado',   bg: '#d1fae5', color: '#059669' },
  EN_PROCESO: { label: 'En proceso', bg: '#dbeafe', color: '#2563eb' },
  COMPLETADO: { label: 'Completado', bg: '#d1fae5', color: '#059669' },
  CANCELADO:  { label: 'Cancelado',  bg: '#fee2e2', color: '#dc2626' },
}
function EstadoPill({ estado }) {
  const c = ESTADOS[estado] ?? ESTADOS.PUBLICADO
  return (
    <span style={{
      background: c.bg, color: c.color,
      padding: '3px 12px', borderRadius: 9999,
      fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
    }}>{c.label}</span>
  )
}

/* ─── Modal base ─── */
function Modal({ titulo, onClose, children, maxWidth = 480 }) {
  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, zIndex: 1000,
    }}>
      <div style={{
        background: 'white', borderRadius: 16, overflow: 'hidden',
        width: '100%', maxWidth,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        maxHeight: '90vh', overflowY: 'auto',
      }}>
        <div style={{
          background: 'var(--rc-navy)', padding: '16px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 1,
        }}>
          <h3 style={{ color: 'white', margin: 0, fontWeight: 700, fontSize: 18 }}>{titulo}</h3>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)',
            fontSize: 20, cursor: 'pointer', lineHeight: 1, padding: '0 4px',
          }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  )
}

/* ─── Modal de confirmación ─── */
function ModalConfirmar({ mensaje, onConfirmar, onCancelar }) {
  return (
    <div onClick={e => e.target === e.currentTarget && onCancelar()} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, zIndex: 1100,
    }}>
      <div style={{
        background: 'white', borderRadius: 16, overflow: 'hidden',
        width: '100%', maxWidth: 380,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      }}>
        <div style={{ background: '#ef4444', padding: '16px 24px' }}>
          <h3 style={{ color: 'white', margin: 0, fontWeight: 700, fontSize: 18 }}>⚠️ Confirmar acción</h3>
        </div>
        <div style={{ padding: 24 }}>
          <p style={{ color: 'var(--rc-text)', margin: '0 0 24px', fontSize: 15 }}>{mensaje}</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onConfirmar} style={{
              flex: 1, padding: 12,
              background: '#ef4444', color: 'white',
              border: 'none', borderRadius: 9999,
              fontWeight: 700, cursor: 'pointer', fontSize: 14,
            }}>Sí, cancelar</button>
            <button onClick={onCancelar} style={{
              flex: 1, padding: 12,
              background: 'var(--rc-bg-alt)', color: 'var(--rc-text)',
              border: '1.5px solid var(--rc-border-soft)', borderRadius: 9999,
              fontWeight: 600, cursor: 'pointer', fontSize: 14,
            }}>No, volver</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Modal de éxito ─── */
function ModalExito({ mensaje, onCerrar }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 20, zIndex: 1100,
    }}>
      <div style={{
        background: 'white', borderRadius: 16, overflow: 'hidden',
        width: '100%', maxWidth: 340,
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        textAlign: 'center',
      }}>
        <div style={{ background: 'var(--rc-green)', padding: '20px 24px' }}>
          <p style={{ fontSize: 40, margin: 0 }}>✅</p>
        </div>
        <div style={{ padding: 24 }}>
          <p style={{ color: 'var(--rc-text)', fontWeight: 600, fontSize: 15, margin: '0 0 20px' }}>{mensaje}</p>
          <button onClick={onCerrar} style={{
            width: '100%', padding: 12,
            background: 'var(--rc-green)', color: 'white',
            border: 'none', borderRadius: 9999,
            fontWeight: 700, cursor: 'pointer', fontSize: 15,
          }}>Aceptar</button>
        </div>
      </div>
    </div>
  )
}

/* ─── Formulario de servicio ─── */
function ServiceForm({ form, setForm, onSubmit, onCancel, submitLabel, enviando, errores = {} }) {
  const campos = [
    { name: 'descripcion', label: 'Descripción del servicio',             placeholder: 'Ej: Transporte de 50 sacos de café (mín. 10 caracteres)' },
    { name: 'origen',      label: 'Dónde recoger o realizar el servicio', placeholder: 'Ej: Finca El Roble, Km 23' },
    { name: 'destino',     label: 'A dónde llevar o entregar el servicio', placeholder: 'Ej: Cooperativa Central' },
    { name: 'precio',      label: form.tipoPago === 'TRUEQUE' ? 'Detalle del trueque' : 'Precio ofrecido', placeholder: form.tipoPago === 'TRUEQUE' ? 'Ej: 2 galones de leche' : 'Ej: 150,000' },
  ]
  return (
    <form onSubmit={onSubmit}>
      {campos.map(f => (
        <div key={f.name} style={{ marginBottom: 14 }}>
          <label style={lblStyle}>{f.label}</label>
          <input
            value={form[f.name]}
            placeholder={f.placeholder}
            onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
            style={{
              ...inpStyle,
              border: errores[f.name] ? '1.5px solid #ef4444' : '1.5px solid var(--rc-green-light)',
            }}
          />
          {errores[f.name] && (
            <p style={{ color: '#ef4444', fontSize: 12, margin: '4px 0 0 12px', fontWeight: 500 }}>
              ⚠️ {errores[f.name]}
            </p>
          )}
        </div>
      ))}

      <div style={{ marginBottom: 20 }}>
        <label style={lblStyle}>Tipo de pago</label>
        <select
          value={form.tipoPago}
          onChange={e => setForm(p => ({ ...p, tipoPago: e.target.value }))}
          style={inpStyle}
        >
          <option value="DINERO">Monetario</option>
          <option value="TRUEQUE">Trueque</option>
        </select>
      </div>

      {errores.servidor && (
        <div style={{
          background: '#fee2e2', color: '#dc2626',
          borderRadius: 10, padding: '10px 14px',
          fontSize: 13, fontWeight: 500, marginBottom: 14,
        }}>
          ⚠️ {errores.servidor}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10 }}>
        <button type="submit" disabled={enviando} style={{
          flex: 1, padding: 14,
          background: 'var(--rc-green)', color: 'white',
          border: 'none', borderRadius: 9999,
          fontWeight: 700, cursor: enviando ? 'not-allowed' : 'pointer',
          fontSize: 15, opacity: enviando ? 0.7 : 1,
        }}>
          {enviando ? 'Guardando...' : submitLabel}
        </button>
        <button type="button" onClick={onCancel} style={{
          flex: 1, padding: 14,
          background: 'var(--rc-bg-alt)', color: 'var(--rc-text)',
          border: '1.5px solid var(--rc-border-soft)', borderRadius: 9999,
          fontWeight: 600, cursor: 'pointer', fontSize: 15,
        }}>
          Cancelar
        </button>
      </div>
    </form>
  )
}

const EMPTY = { descripcion: '', origen: '', destino: '', precio: '', tipoPago: 'DINERO' }

/* ─── Página principal ─── */
export default function SolicitarPage() {
  const navigate = useNavigate()
  const [servicios, setServicios]           = useState([])
  const [loading, setLoading]               = useState(true)
  const [modalAgregar, setModalAgregar]     = useState(false)
  const [modalEditar, setModalEditar]       = useState(null)
  const [modalVer, setModalVer]             = useState(null)
  const [modalConfirmar, setModalConfirmar] = useState(null)
  const [modalExito, setModalExito]         = useState('')
  const [form, setForm]                     = useState(EMPTY)
  const [errores, setErrores]               = useState({})
  const [enviando, setEnviando]             = useState(false)
  const [hoveredRow, setHoveredRow]         = useState(null)

  useEffect(() => { fetchServicios() }, [])

  async function fetchServicios() {
    setLoading(true)
    try {
      const token = localStorage.getItem('rc_token')
      const res  = await fetch('/api/services', { headers: { Authorization: `Bearer ${token}` } })
      const data = await res.json()
      setServicios(data.data ?? [])
    } catch { setServicios([]) }
    finally  { setLoading(false) }
  }

  function validar() {
    const resultado = servicioSchema.safeParse(form)
    if (!resultado.success) {
      const msgs = {}
      resultado.error.issues.forEach(i => { msgs[i.path[0]] = i.message })
      setErrores(msgs)
      return false
    }
    setErrores({})
    return true
  }

  function abrirEditar(s) {
    setForm({
      descripcion: s.serviceDescription,
      origen:      s.originAddress,
      destino:     s.destinationAddress,
      precio:      s.offeredValue,
      tipoPago:    s.payment,
    })
    setErrores({})
    setModalEditar(s)
  }

  function cerrarAgregar() {
    setModalAgregar(false)
    setForm(EMPTY)
    setErrores({})
  }

  function cerrarEditar() {
    setModalEditar(null)
    setForm(EMPTY)
    setErrores({})
  }

  async function guardarNuevo(e) {
    e.preventDefault()
    if (!validar()) return
    setEnviando(true)
    try {
      const token = localStorage.getItem('rc_token')
      const res = await fetch('/api/services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          serviceDescription: form.descripcion,
          originAddress:      form.origen,
          destinationAddress: form.destino,
          offeredValue:       form.precio,
          payment:            form.tipoPago,
          exchangeDetail:     form.tipoPago === 'TRUEQUE' ? form.precio : null,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const msgs = data.errors
          ? Object.values(data.errors).flat().join(' | ')
          : data.error ?? 'Error al publicar el servicio'
        setErrores({ servidor: msgs })
        return
      }
      cerrarAgregar()
      fetchServicios()
      setModalExito('¡Servicio publicado correctamente!')
    } finally { setEnviando(false) }
  }

  async function guardarEdicion(e) {
    e.preventDefault()
    if (!validar()) return
    setEnviando(true)
    try {
      const token = localStorage.getItem('rc_token')
      const res = await fetch(`/api/services/${modalEditar.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          serviceDescription: form.descripcion,
          originAddress:      form.origen,
          destinationAddress: form.destino,
          offeredValue:       form.precio,
          payment:            form.tipoPago,
          exchangeDetail:     form.tipoPago === 'TRUEQUE' ? form.precio : null,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const msgs = data.errors
          ? Object.values(data.errors).flat().join(' | ')
          : data.error ?? 'Error al guardar los cambios'
        setErrores({ servidor: msgs })
        return
      }
      cerrarEditar()
      fetchServicios()
      setModalExito('¡Servicio actualizado correctamente!')
    } finally { setEnviando(false) }
  }

  async function confirmarCancelar() {
    const id = modalConfirmar
    setModalConfirmar(null)
    try {
      const token = localStorage.getItem('rc_token')
      await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ serviceState: 'CANCELADO' }),
      })
      fetchServicios()
      setModalExito('Servicio cancelado.')
    } catch {
      alert('Error al cancelar el servicio.')
    }
  }

  const cols = '2fr 1.4fr 1.4fr 1.4fr 1fr 110px'

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rc-bg)', padding: '24px 28px' }}>
      <button onClick={() => navigate('/')} style={backStyle}>← Volver</button>

      <div style={{ maxWidth: 960, margin: '18px auto 0' }}>
        <div style={{
          background: 'var(--rc-navy)',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '4px 6px 0 rgba(13,27,53,0.35)',
        }}>
          {/* Header */}
          <div style={{
            padding: '18px 24px',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <h2 style={{ color: 'white', margin: 0, fontWeight: 700, fontSize: 20 }}>
              Mis Servicios Solicitados
            </h2>
            <button onClick={() => { setForm(EMPTY); setErrores({}); setModalAgregar(true) }} style={{
              background: 'var(--rc-green)', color: 'white',
              border: 'none', padding: '10px 18px',
              borderRadius: 9999, fontWeight: 700, fontSize: 14, cursor: 'pointer',
            }}>
              + Agregar Servicio
            </button>
          </div>

          {/* Tabla */}
          <div style={{ background: 'white', borderRadius: '0 0 18px 18px', overflow: 'hidden' }}>
            {/* Cabecera */}
            <div style={{
              display: 'grid', gridTemplateColumns: cols,
              padding: '10px 20px',
              background: 'var(--rc-green-muted)',
              borderBottom: '1px solid var(--rc-border-soft)',
            }}>
              {['Descripción','Recoger en','Entregar en','Precio','Estado','Acciones'].map(h => (
                <span key={h} style={{ fontSize: 12, fontWeight: 700, color: 'var(--rc-text)' }}>{h}</span>
              ))}
            </div>

            {/* Filas */}
            {loading ? (
              <p style={{ padding: '28px 20px', color: 'var(--rc-text-soft)', margin: 0, textAlign: 'center' }}>
                Cargando servicios...
              </p>
            ) : servicios.length === 0 ? (
              <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                <p style={{ fontSize: 36, margin: '0 0 8px' }}>📭</p>
                <p style={{ color: 'var(--rc-text-faint)', margin: 0, fontSize: 14 }}>
                  No tienes servicios aún. ¡Agrega tu primero!
                </p>
              </div>
            ) : servicios.map(s => (
              <div
                key={s.id}
                onMouseEnter={() => setHoveredRow(s.id)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  display: 'grid', gridTemplateColumns: cols,
                  padding: '13px 20px', alignItems: 'center',
                  borderBottom: '1px solid var(--rc-border-soft)',
                  background: hoveredRow === s.id ? 'var(--rc-green-muted)' : 'white',
                  transition: 'background 0.15s',
                }}
              >
                <span style={{ fontSize: 13, color: 'var(--rc-text)', fontWeight: 500, paddingRight: 8,
                               overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {s.serviceDescription}
                </span>
                <span style={{ fontSize: 12, color: 'var(--rc-green-dark)', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <PinIcon /> {s.originAddress}
                </span>
                <span style={{ fontSize: 12, color: '#6b7280', display: 'flex', alignItems: 'center', gap: 3 }}>
                  <PinIcon color="#9ca3af" /> {s.destinationAddress}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontWeight: 700, fontSize: 13, color: 'var(--rc-text)' }}>{s.offeredValue}</span>
                  <span style={{ fontSize: 10, color: '#9ca3af', background: '#f3f4f6', padding: '2px 6px', borderRadius: 4 }}>
                    {s.payment === 'DINERO' ? 'Monetario' : 'Trueque'}
                  </span>
                </div>
                <EstadoPill estado={s.serviceState} />
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={() => abrirEditar(s)}
                    title="Editar"
                    style={iconBtn('var(--rc-navy)')}
                  ><EditIcon /></button>
                  <button
                    onClick={() => setModalVer(s)}
                    title="Ver estado"
                    style={iconBtn('var(--rc-green)')}
                  ><EyeIcon /></button>
                  <button
                    onClick={() => setModalConfirmar(s.id)}
                    title="Cancelar servicio"
                    style={iconBtn('#ef4444')}
                  ><TrashIcon /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Modal Agregar ── */}
      {modalAgregar && (
        <Modal titulo="Nuevo Servicio" onClose={cerrarAgregar}>
          <ServiceForm
            form={form} setForm={setForm}
            onSubmit={guardarNuevo} onCancel={cerrarAgregar}
            submitLabel="Publicar Servicio" enviando={enviando} errores={errores}
          />
        </Modal>
      )}

      {/* ── Modal Editar ── */}
      {modalEditar && (
        <Modal titulo="Editar Servicio" onClose={cerrarEditar}>
          <ServiceForm
            form={form} setForm={setForm}
            onSubmit={guardarEdicion} onCancel={cerrarEditar}
            submitLabel="Guardar Cambios" enviando={enviando} errores={errores}
          />
        </Modal>
      )}

      {/* ── Modal Ver Estado ── */}
      {modalVer && (
        <Modal titulo="Estado del Servicio" onClose={() => setModalVer(null)} maxWidth={400}>
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 4px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}>
              Descripción
            </p>
            <p style={{ fontWeight: 500, margin: 0, color: 'var(--rc-text)', fontSize: 14 }}>
              {modalVer.serviceDescription}
            </p>
          </div>
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 4px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}>
              Origen
            </p>
            <p style={{ fontWeight: 500, margin: 0, color: 'var(--rc-text)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
              <PinIcon /> {modalVer.originAddress}
            </p>
          </div>
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 4px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}>
              Destino
            </p>
            <p style={{ fontWeight: 500, margin: 0, color: 'var(--rc-text)', fontSize: 14, display: 'flex', alignItems: 'center', gap: 4 }}>
              <PinIcon color="#9ca3af" /> {modalVer.destinationAddress}
            </p>
          </div>
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 8px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}>
              Estado
            </p>
            <EstadoPill estado={modalVer.serviceState} />
          </div>
          <div style={{
            background: 'var(--rc-green-muted)', borderRadius: 10,
            padding: '12px 16px', marginBottom: 24,
          }}>
            <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 2px', textTransform: 'uppercase', fontWeight: 700, letterSpacing: 1 }}>
              Precio ofrecido
            </p>
            <p style={{ fontWeight: 800, fontSize: 22, color: 'var(--rc-green)', margin: 0 }}>
              {modalVer.offeredValue}
            </p>
            <p style={{ fontSize: 11, color: 'var(--rc-text-soft)', margin: '2px 0 0' }}>
              {modalVer.payment === 'DINERO' ? 'Pago monetario' : 'Trueque'}
            </p>
          </div>
          <button onClick={() => setModalVer(null)} style={{
            width: '100%', padding: 14,
            background: 'var(--rc-navy)', color: 'white',
            border: 'none', borderRadius: 12,
            fontWeight: 700, cursor: 'pointer', fontSize: 15,
          }}>Cerrar</button>
        </Modal>
      )}

      {/* ── Modal Confirmación cancelar ── */}
      {modalConfirmar && (
        <ModalConfirmar
          mensaje="¿Estás seguro de que quieres cancelar este servicio? Esta acción no se puede deshacer."
          onConfirmar={confirmarCancelar}
          onCancelar={() => setModalConfirmar(null)}
        />
      )}

      {/* ── Modal Éxito ── */}
      {modalExito && (
        <ModalExito
          mensaje={modalExito}
          onCerrar={() => setModalExito('')}
        />
      )}
    </div>
  )
}

/* ─── Estilos ─── */
const backStyle = {
  background: 'transparent', border: 'none',
  color: 'var(--rc-text)', fontWeight: 600, fontSize: 14,
  cursor: 'pointer', padding: '4px 0',
  display: 'flex', alignItems: 'center', gap: 4,
}
const iconBtn = (bg) => ({
  width: 30, height: 30, background: bg,
  border: 'none', borderRadius: 8,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  cursor: 'pointer',
})
const lblStyle = {
  display: 'block', fontWeight: 600,
  color: 'var(--rc-text)', fontSize: 13, marginBottom: 6,
}
const inpStyle = {
  width: '100%', padding: '11px 16px',
  background: 'var(--rc-green-muted)',
  borderRadius: 9999, color: 'var(--rc-text)',
  fontSize: 14, outline: 'none', boxSizing: 'border-box',
}
