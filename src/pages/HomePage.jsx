import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function TruckIcon({ size = 32, color = 'white' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
    </svg>
  )
}

function PersonIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="white">
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
    </svg>
  )
}

function Blob({ style }) {
  return (
    <div style={{
      position: 'absolute', borderRadius: '50%',
      background: 'var(--rc-green)', opacity: 0.22,
      filter: 'blur(55px)', pointerEvents: 'none',
      ...style,
    }} />
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const [hovered, setHovered] = useState(null)

  const cards = [
    {
      id: 'solicitar',
      icon: <PersonIcon />,
      title: 'Solicitar servicio',
      desc: 'Publica lo que necesitas',
      path: '/solicitar',
    },
    {
      id: 'realizar',
      icon: <TruckIcon />,
      title: 'Realizar servicio',
      desc: 'Acepta servicios disponibles',
      path: '/realizar',
    },
  ]

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--rc-bg)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <Blob style={{ width: 200, height: 200, top: 10,  left: 10 }} />
      <Blob style={{ width: 100, height: 100, top: 220, left: 30 }} />
      <Blob style={{ width: 220, height: 220, bottom: 30, right: 40 }} />
      <Blob style={{ width: 90,  height: 90,  bottom: 220, left: 180 }} />
      <Blob style={{ width: 160, height: 160, top: 80,  right: 120 }} />

      <div style={{
        width: 64, height: 64,
        background: 'var(--rc-navy)',
        borderRadius: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 16, zIndex: 1,
        boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
      }}>
        <TruckIcon color="var(--rc-green)" size={34} />
      </div>

      <h1 style={{
        color: 'var(--rc-navy)', fontWeight: 800, fontSize: 40,
        margin: '0 0 8px', letterSpacing: '-0.5px', zIndex: 1,
      }}>
        Rapicampo
      </h1>
      <p style={{
        color: 'var(--rc-text-soft)', fontSize: 15,
        margin: '0 0 44px', zIndex: 1,
      }}>
        Conectando campo y servicio
      </p>

      <div style={{ display: 'flex', gap: 20, zIndex: 1 }}>
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => navigate(card.path)}
            onMouseEnter={() => setHovered(card.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              width: 175,
              background: hovered === card.id ? 'var(--rc-green-muted)' : 'white',
              border: '2px solid var(--rc-navy)',
              borderRadius: 20,
              boxShadow: hovered === card.id ? '6px 8px 0 var(--rc-navy)' : '4px 6px 0 var(--rc-navy)',
              padding: '28px 20px 24px',
              cursor: 'pointer',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: 14,
              transition: 'background 0.18s, box-shadow 0.15s, transform 0.15s',
              transform: hovered === card.id ? 'translateY(-3px)' : 'none',
            }}
          >
            <div style={{
              width: 64, height: 64,
              background: 'var(--rc-green)',
              borderRadius: 16,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {card.icon}
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0 0 4px', color: 'var(--rc-navy)', fontWeight: 700, fontSize: 15 }}>
                {card.title}
              </p>
              <p style={{ margin: 0, color: 'var(--rc-text-faint)', fontSize: 12 }}>
                {card.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
