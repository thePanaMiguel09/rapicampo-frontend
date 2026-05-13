import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function PinIcon({ color = '#22c55e' }) {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill={color} style={{ flexShrink: 0 }}>
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  )
}

function PersonAvatar() {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: '50%',
      border: '2px solid rgba(255,255,255,0.7)',
      background: 'rgba(255,255,255,0.15)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      flexShrink: 0,
    }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
      </svg>
    </div>
  )
}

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
      padding: '4px 12px', borderRadius: 9999,
      fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap',
    }}>{c.label}</span>
  )
}

function ServiceCard({ s, onDetalle, onAceptar, onDesistir, loading }) {
  const isAceptado = s.serviceState === 'ACEPTADO'
  return (
    <div style={{
      background: 'white',
      border: '2px solid var(--rc-navy)',
      borderRadius: 20,
      boxShadow: '4px 6px 0 var(--rc-navy)',
      overflow: 'hidden',
    }}>
      <div style={{
        background: 'var(--rc-green)',
        padding: '12px 14px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <PersonAvatar />
          <div>
            <p style={{ color: 'white', fontWeight: 700, margin: 0, fontSize: 14, lineHeight: 1.2 }}>
              {s.requester?.nombre ?? 'Usuario'}
            </p>
            <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0, fontSize: 11 }}>Solicitante</p>
          </div>
        </div>
        <EstadoPill estado={s.serviceState} />
      </div>

      <div style={{ padding: '14px 16px' }}>
        <p style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 1, margin: '0 0 3px', textTransform: 'uppercase' }}>
          Descripción
        </p>
        <p style={{ fontWeight: 600, color: 'var(--rc-text)', fontSize: 14, margin: '0 0 12px' }}>
          {s.serviceDescription}
        </p>

        <div style={{ display: 'flex', gap: 20, marginBottom: 12 }}>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 1, margin: '0 0 2px', textTransform: 'uppercase' }}>
              Recogida
            </p>
            <p style={{ fontSize: 12, color: 'var(--rc-green-dark)', margin: 0, display: 'flex', alignItems: 'center', gap: 3 }}>
              <PinIcon /> {s.originAddress}
            </p>
          </div>
          <div>
            <p style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 1, margin: '0 0 2px', textTransform: 'uppercase' }}>
              Entrega
            </p>
            <p style={{ fontSize: 12, color: '#6b7280', margin: 0, display: 'flex', alignItems: 'center', gap: 3 }}>
              <PinIcon color="#9ca3af" /> {s.destinationAddress}
            </p>
          </div>
        </div>

        <div style={{
          background: 'var(--rc-green-muted)',
          borderRadius: 10, padding: '10px 14px', marginBottom: 14,
        }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: '#9ca3af', letterSpacing: 1, margin: '0 0 2px', textTransform: 'uppercase' }}>
            Ofrece
          </p>
          <p style={{ fontWeight: 800, fontSize: 22, color: 'var(--rc-green)', margin: 0, lineHeight: 1.2 }}>
            {s.offeredValue}
          </p>
          <p style={{ fontSize: 11, color: 'var(--rc-text-soft)', margin: '2px 0 0' }}>
            {s.payment === 'DINERO' ? 'Pago monetario' : 'Trueque'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onDetalle} style={{
            flex: 1, padding: '9px 0',
            background: 'white', color: 'var(--rc-text)',
            border: '1.5px solid var(--rc-border-soft)',
            borderRadius: 9999, fontWeight: 600, fontSize: 13,
            cursor: 'pointer',
          }}>
            👁 Detalle
          </button>
          {isAceptado ? (
            <button onClick={onDesistir} disabled={loading} style={{
              flex: 1, padding: '9px 0',
              background: '#ef4444', color: 'white',
              border: 'none', borderRadius: 9999,
              fontWeight: 700, fontSize: 13,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}>
              ✕ Desistir
            </button>
          ) : (
            <button onClick={onAceptar} disabled={loading} style={{
              flex: 1, padding: '9px 0',
              background: 'var(--rc-green)', color: 'white',
              border: 'none', borderRadius: 9999,
              fontWeight: 700, fontSize: 13,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}>
              ✓ Aceptar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default function RealizarPage() {
  const navigate = useNavigate()
  const [servicios, setServicios]       = useState([])
  const [loading, setLoading]           = useState(true)
  const [modalDetalle, setModalDetalle] = useState(null)
  const [procesando, setProcesando]     = useState(null)

  useEffect(() => { fetchServicios() }, [])

  async function fetchServicios() {
    setLoading(true)
    try {
      const token = localStorage.getItem('rc_token')
      const res  = await fetch('/api/services', { headers: { Authorization: `Bearer ${token}` } })
      const data = await res.json()
      setServicios((data.data ?? []).filter(s =>
        s.serviceState === 'PUBLICADO' || s.serviceState === 'ACEPTADO'
      ))
    } catch { setServicios([]) }
    finally  { setLoading(false) }
  }

  async function cambiarEstado(id, state) {
    setProcesando(id)
    try {
      const token = localStorage.getItem('rc_token')
      await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ serviceState: state }),
      })
      fetchServicios()
    } finally { setProcesando(null) }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--rc-bg)', padding: '24px 32px' }}>
      <button onClick={() => navigate('/')} style={backStyle}>← Volver</button>

      <h2 style={{ color: 'var(--rc-navy)', fontWeight: 800, fontSize: 28, margin: '16px 0 24px' }}>
        Servicios Disponibles
      </h2>

      {loading ? (
        <p style={{ color: 'var(--rc-text-soft)' }}>Cargando...</p>
      ) : servicios.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--rc-text-faint)' }}>
          <p style={{ fontSize: 40, margin: '0 0 8px' }}>📭</p>
          <p style={{ margin: 0 }}>No hay servicios disponibles por ahora.</p>
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
          gap: 24,
        }}>
          {servicios.map(s => (
            <ServiceCard
              key={s.id} s={s}
              onDetalle={() => setModalDetalle(s)}
              onAceptar={() => cambiarEstado(s.id, 'ACEPTADO')}
              onDesistir={() => cambiarEstado(s.id, 'PUBLICADO')}
              loading={procesando === s.id}
            />
          ))}
        </div>
      )}

      {modalDetalle && (
        <div onClick={e => e.target === e.currentTarget && setModalDetalle(null)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 20, zIndex: 1000,
        }}>
          <div style={{
            background: 'white', borderRadius: 16, overflow: 'hidden',
            width: '100%', maxWidth: 440,
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }}>
            <div style={{ background: 'var(--rc-navy)', padding: '16px 24px' }}>
              <h3 style={{ color: 'white', margin: 0, fontWeight: 700 }}>Detalle del Servicio</h3>
            </div>
            <div style={{ padding: 24 }}>
              {[
                { label: 'Solicitante:',  value: modalDetalle.requester?.nombre ?? 'N/A', bold: true },
                { label: 'Descripción:',  value: modalDetalle.serviceDescription },
                { label: 'Recoger en:',   value: modalDetalle.originAddress },
                { label: 'Entregar en:',  value: modalDetalle.destinationAddress },
              ].map(r => (
                <div key={r.label} style={{ marginBottom: 12 }}>
                  <p style={{ fontSize: 13, color: '#9ca3af', margin: '0 0 2px' }}>{r.label}</p>
                  <p style={{ fontWeight: r.bold ? 700 : 500, margin: 0, color: 'var(--rc-text)' }}>{r.value}</p>
                </div>
              ))}
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: '#9ca3af', margin: '0 0 2px' }}>Precio ofrecido:</p>
                <p style={{ fontWeight: 800, fontSize: 24, color: 'var(--rc-green)', margin: 0, lineHeight: 1.2 }}>
                  {modalDetalle.offeredValue}
                </p>
                <p style={{ fontSize: 12, color: '#9ca3af', margin: '2px 0 0' }}>
                  ({modalDetalle.payment === 'DINERO' ? 'Pago monetario' : 'Trueque'})
                </p>
              </div>
              <button onClick={() => setModalDetalle(null)} style={{
                width: '100%', padding: 14,
                background: 'var(--rc-navy)', color: 'white',
                border: 'none', borderRadius: 12,
                fontWeight: 700, cursor: 'pointer', fontSize: 15,
              }}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const backStyle = {
  background: 'transparent', border: 'none',
  color: 'var(--rc-text)', fontWeight: 600, fontSize: 14,
  cursor: 'pointer', padding: '4px 0',
  display: 'flex', alignItems: 'center', gap: 4,
}
