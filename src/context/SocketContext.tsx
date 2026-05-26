import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  ReactNode,
} from "react";
import { io, Socket } from "socket.io-client";
import {
  WsNotificationSchema,
  WsNotification,
} from "../features/services/schemas/service.schema";

interface SocketContextValue {
  connected: boolean;
  subscribe: (event: string, handler: (data: unknown) => void) => () => void;
  notifications: WsNotification[];
  clearNotifications: () => void;
  dismissNotification: (id: string) => void;
}

const SocketContext = createContext<SocketContextValue | null>(null);

interface SocketProviderProps {
  children: ReactNode;
  userId: string | null;
  token: string | null;
}

export function SocketProvider({
  children,
  userId,
  token,
}: SocketProviderProps) {
  const socketRef = useRef<Socket | null>(null);
  const [connected, setConnected] = useState(false);
  const [notifications, setNotifications] = useState<WsNotification[]>([]);

  const handlersRef = useRef<Map<string, Set<(data: unknown) => void>>>(
    new Map(),
  );

  useEffect(() => {
    if (!token || !userId) return;

    const SOCKET_URL =
      import.meta.env.VITE_SOCKET_URL ||
      "https://rapicampo-backend.onrender.com";

    const socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 2_000,
      reconnectionDelayMax: 30_000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      setConnected(true);
      socket.emit("authenticate", userId);
    });

    socket.on("disconnect", () => setConnected(false));

    socket.on("connect_error", (err) => {
      console.warn("[Socket] Error de conexión:", err.message);
    });

    socket.on("new_notification", (raw: unknown) => {
      const parsed = WsNotificationSchema.safeParse(raw);
      if (!parsed.success) {
        console.warn("[Socket] Notificación inválida ignorada:", parsed.error);
        return;
      }
      setNotifications((prev) => [parsed.data, ...prev]);

      handlersRef.current
        .get("new_notification")
        ?.forEach((fn) => fn(parsed.data));
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
      setConnected(false);
    };
  }, [token, userId]);

  const subscribe = useCallback(
    (event: string, handler: (data: unknown) => void): (() => void) => {
      if (!handlersRef.current.has(event)) {
        handlersRef.current.set(event, new Set());

        if (event !== "new_notification" && socketRef.current) {
          socketRef.current.on(event, (raw: unknown) => {
            handlersRef.current.get(event)?.forEach((fn) => fn(raw));
          });
        }
      }

      handlersRef.current.get(event)!.add(handler);

      return () => {
        handlersRef.current.get(event)?.delete(handler);
      };
    },
    [],
  );

  const clearNotifications = useCallback(() => setNotifications([]), []);

  const dismissNotification = useCallback(
    (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id)),
    [],
  );

  return (
    <SocketContext.Provider
      value={{
        connected,
        subscribe,
        notifications,
        clearNotifications,
        dismissNotification,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket(): SocketContextValue {
  const ctx = useContext(SocketContext);
  if (!ctx) {
    throw new Error("useSocket debe usarse dentro de <SocketProvider>");
  }
  return ctx;
}
