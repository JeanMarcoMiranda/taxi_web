// src/core/websocket/useSocket.ts
import { useCallback, useEffect } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import { type WebSocketEventType } from './events';
import { useSocketStore } from './store';
import { useAuthStore } from '@/features/auth/store';
import { createSocketMessage, getWebSocketOptions, WS_URL } from './socket';

export interface UseSocketReturn {
  send: <T>(action: WebSocketEventType, payload: T) => void;
  readyState: ReadyState;
  connectionStatus: number;
  connected: boolean;
}

export const useSocket = (): UseSocketReturn => {
  const token = useAuthStore((state) => state.token);
  const {
    setLastMessage,
    setConnectionStatus,
    connectionStatus,
    connected
  } = useSocketStore((state) => ({
    setLastMessage: state.setLastMessage,
    setConnectionStatus: state.setConnectionStatus,
    connectionStatus: state.connectionStatus,
    connected: state.connected
  }));

  const { sendMessage, lastMessage, readyState } = useWebSocket(
    WS_URL,
    getWebSocketOptions(token ?? undefined)
  );

  // Actualizar el estado global cuando llegan mensajes
  useEffect(() => {
    if (lastMessage) {
      try {
        // Parsear el mensaje para asegurar que tiene el formato esperado
        const parsedMessage = JSON.parse(lastMessage.data);
        if (
          typeof parsedMessage === 'object' &&
          parsedMessage !== null &&
          'action' in parsedMessage &&
          'payload' in parsedMessage
        ) {
          setLastMessage(parsedMessage);
        } else {
          console.warn('Mensaje WebSocket inválido:', parsedMessage);
        }
      } catch (error) {
        console.error('Error al parsear mensaje WebSocket:', error);
      }
    }
  }, [lastMessage, setLastMessage]);

  // Actualizar el estado de conexión
  useEffect(() => {
    setConnectionStatus(readyState);
  }, [readyState, setConnectionStatus]);

  // Método tipado para enviar mensajes
  const send = useCallback(<T>(action: WebSocketEventType, payload: T): void => {
    if (readyState !== ReadyState.OPEN) {
      console.warn('WebSocket no está conectado. Estado:', readyState);
      return;
    }
    sendMessage(createSocketMessage(action, payload));
  }, [sendMessage, readyState]);

  return {
    send,
    readyState,
    connectionStatus,
    connected
  };
};