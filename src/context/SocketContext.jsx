import { createContext, useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from '../hooks/useAuth.js'

export const SocketContext = createContext(null)

export function SocketProvider({ children }) {
  const { token } = useAuth()
  const socketRef = useRef(null)
  const [connected, setConnected] = useState(false)

  useEffect(() => {
    if (!token) return
    socketRef.current = io(import.meta.env.VITE_SOCKET_URL || '', {
      auth: { token }
    })
    socketRef.current.on('connect',    () => setConnected(true))
    socketRef.current.on('disconnect', () => setConnected(false))
   return () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null; // Limpiamos la referencia
    }
  };
  }, [token])

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, connected }}>
      {children}
    </SocketContext.Provider>
  )
}
