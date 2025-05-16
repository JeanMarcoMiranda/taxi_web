// src/core/websocket/useSocket.ts
import { useCallback, useEffect } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import { WebSocketEvents, type SignInErrorPayload, type SignInSuccessPayload, type WebSocketEventType, type WebSocketMessage, type WebSocketResponse } from './events';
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
  const { token, setLoading } = useAuthStore();
  const {
    setLastMessage,
    setConnectionStatus,
    connectionStatus,
    connected
  } = useSocketStore();

  const { sendMessage, lastMessage, readyState } = useWebSocket(
    WS_URL,
    getWebSocketOptions(token ?? undefined)
  );

  // Actualizar el estado global cuando llegan mensajes
  useEffect(() => {
    if (lastMessage) {
      try {
        // Parsear el mensaje para asegurar que tiene el formato esperado
        const parsedMessage = JSON.parse(lastMessage.data) as WebSocketResponse;

        console.log("Mensaje WebSocket recibido:", parsedMessage);

        if ('data' in parsedMessage && parsedMessage.data !== null && parsedMessage.status == 200) {
          const successPayload = parsedMessage as SignInSuccessPayload

          if (
            successPayload.data?.token &&
            successPayload.data?.user
          ) {
            // Mapear a WebSocketMessage para compatibilidad con el store
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.SIGNIN_SUCCESS,
              payload: successPayload
            };

            setLastMessage(mappedMessage);
            setLoading(false);
          } else {
            console.warn('Payload de SIGNIN_SUCCESS inválido:', parsedMessage);
            setLoading(false);
          }
        } else if ('error' in parsedMessage && parsedMessage.status === 401) {
          const errorPayload = parsedMessage as SignInErrorPayload;
          if (errorPayload.error) {
            // Mapear a WebSocketMessage para compatibilidad con el store
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.SIGNIN_ERROR,
              payload: errorPayload
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          } else {
            console.warn('Payload de SIGNIN_ERROR inválido:', parsedMessage);
            setLoading(false);
          }
        } else {
          console.warn('Mensaje WebSocket desconocido:', parsedMessage);
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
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