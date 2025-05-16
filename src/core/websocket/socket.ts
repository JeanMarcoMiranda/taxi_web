// src/core/websocket/socket.ts
import type { Options } from 'react-use-websocket';
import type { WebSocketEventType, WebSocketMessage } from './events';

export const WS_URL = import.meta.env.VITE_APP_WEBSOCKET_URL || 'wss://tu-backend.com/ws';

// Opciones tipadas para WebSocket
export const getWebSocketOptions = (token?: string): Options => ({
  onOpen: () => console.log('WebSocket conectado'),
  onClose: () => console.log('WebSocket desconectado'),
  shouldReconnect: (closeEvent) => true,
  reconnectAttempts: 10,
  reconnectInterval: 3000,
  queryParams: token ? { token } : {},
  share: true, // Importante: permite compartir la conexión
});

// Función para formatear mensajes al servidor
export function createSocketMessage<T>(action: WebSocketEventType, payload: T): string {
  const message = {
    action,
    payload,
  }

  console.log("Message to send:", message);
  return JSON.stringify({ action, payload });
}

// Parser tipado para mensajes recibidos
export function parseSocketMessage(message: MessageEvent): WebSocketMessage | null {
  try {
    return JSON.parse(message.data) as WebSocketMessage;
  } catch (e) {
    console.error('Error parsing WebSocket message:', e);
    return null;
  }
}