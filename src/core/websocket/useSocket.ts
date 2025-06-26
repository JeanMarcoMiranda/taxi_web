// src/core/websocket/useSocket.ts
import { useCallback, useEffect, useMemo } from 'react';
import useWebSocket, { ReadyState } from 'react-use-websocket';
import {
  WebSocketEvents,
  type GetAllConnectedDriversSuccessPayload,
  type GetDriverDetailsSuccessPayload,
  type ServicesFilteredPayload,
  type SignInErrorPayload,
  type SignInSuccessPayload,
  type UserOnlinePayload,
  type UserUpdateLocationPayload,
  type WebSocketEventType,
  type WebSocketMessage,
  type WebSocketResponse
} from './events';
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

  const options = useMemo(() => getWebSocketOptions(), []);

  const { sendMessage, lastMessage, readyState } = useWebSocket(
    WS_URL,
    // getWebSocketOptions(token ?? undefined)
    options
  );

  useEffect(() => {
    if (readyState === ReadyState.OPEN && token) {
      console.log("✅ Enviando registro de conexión al reconectar");

      sendMessage(
        createSocketMessage(WebSocketEvents.REGISTER_CONNECTION, { token })
      );
    }
  }, [readyState, token]);

  // Actualizar el estado global cuando llegan mensajes
  useEffect(() => {
    if (lastMessage) {
      try {
        // Parsear el mensaje para asegurar que tiene el formato esperado
        const parsedMessage = JSON.parse(lastMessage.data) as WebSocketResponse;

        console.log("Mensaje WebSocket recibido:", parsedMessage);

        if ('data' in parsedMessage && parsedMessage.status === 200) {
          // Manage REGISTER_CONNECTION
          if (
            typeof parsedMessage.data === "string" &&
            parsedMessage.data === "Registered user"
          ) {
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.REGISTER_CONNECTION,
              payload: parsedMessage,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }

          // Manage SIGNIN_SUCCESS
          else if (
            parsedMessage.data &&
            'token' in parsedMessage.data &&
            'user' in parsedMessage.data
          ) {
            const successPayload = parsedMessage as SignInSuccessPayload;

            if (successPayload.data?.token && successPayload.data?.user) {
              // Mapear a WebSocketMessage para compatibilidad con el store
              const mappedMessage: WebSocketMessage = {
                action: WebSocketEvents.SIGNIN_SUCCESS,
                payload: successPayload,
              };

              setLastMessage(mappedMessage);
              setLoading(false);
            } else {
              console.warn('Payload de SIGNIN_SUCCESS inválido:', parsedMessage);
              setLoading(false);
            }
          }

          else if (
            parsedMessage.data &&
            'userDetails' in parsedMessage.data
          ) {
            const driverDetailsPayload = parsedMessage as unknown as GetDriverDetailsSuccessPayload

            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.GETDRIVERDETAILS_SUCCESS,
              payload: driverDetailsPayload
            }

            setLastMessage(mappedMessage)
            setLoading(false)
          }
          // Manage USERONLINE
          else if (parsedMessage.data && 'userId' in parsedMessage) {
            const userOnlinePayload = parsedMessage as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_ONLINE,
              payload: userOnlinePayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }

          else if (
            'userId' in parsedMessage &&
            'latitude' in parsedMessage &&
            'longitude' in parsedMessage
          ) {
            const updateLocationPayload = parsedMessage as UserUpdateLocationPayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_UPDATE_LOCATION,
              payload: updateLocationPayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }
          // Manage GETSERVICESBYFILTER
          else if (
            parsedMessage.data &&
            'allActiveServices' in parsedMessage.data
          ) {
            const servicesPayload = parsedMessage as ServicesFilteredPayload;

            if (servicesPayload.data?.allActiveServices) {
              // Mapear a WebSocketMessage para compatibilidad con el store
              const mappedMessage: WebSocketMessage = {
                action: WebSocketEvents.GETACTIVESERVICES_SUCCESS,
                payload: servicesPayload,
              };

              setLastMessage(mappedMessage);
              setLoading(false);
            } else {
              console.warn(
                'Payload de GETSERVICESBYFILTER inválido:',
                parsedMessage
              );
              setLoading(false);
            }
          }
          // Message GETALLCONNECTEDDRIVERS
          else if (
            'allUsers' in parsedMessage.data
          ) {
            const allConnectedDriversPayload = parsedMessage as unknown as GetAllConnectedDriversSuccessPayload

            if (allConnectedDriversPayload.data?.allUsers) {
              const mappedMessage: WebSocketMessage = {
                action: WebSocketEvents.GETCONNECTEDDRIVERS_SUCCESS,
                payload: allConnectedDriversPayload
              }

              setLastMessage(mappedMessage)
              setLoading(false)
            } else {
              console.warn(
                'Payload de GETALLCONNECTEDDRIVERS inválido:',
                parsedMessage
              );
              setLoading(false);
            }
          }
          else {
            console.warn('Payload de data inválido:', parsedMessage);
            setLoading(false);
          }
        }
        else if ('action' in parsedMessage && 'payload' in parsedMessage) {
          console.log("capturado mensajes del socket", parsedMessage);
          if (parsedMessage.action === WebSocketEvents.USER_ONLINE) {
            const userOnlinePayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_ONLINE,
              payload: userOnlinePayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }

          if (parsedMessage.action === WebSocketEvents.ADMIN_EVENT_OFFLINE) {
            const userOnlinePayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.ADMIN_EVENT_OFFLINE,
              payload: userOnlinePayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }

          if (parsedMessage.action === WebSocketEvents.USER_UPDATE_LOCATION) {
            const userOnlinePayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_UPDATE_LOCATION,
              payload: userOnlinePayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }
          if (parsedMessage.action === WebSocketEvents.USER_TO_PICK_UP) {
            const userToPickUpPayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_TO_PICK_UP,
              payload: userToPickUpPayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }
          if (parsedMessage.action === WebSocketEvents.USER_WAITING) {
            const userWaitingPayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_WAITING,
              payload: userWaitingPayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }
          if (parsedMessage.action === WebSocketEvents.USER_TO_DROP_OFF) {
            const userToDropOffPayload = parsedMessage.payload as UserOnlinePayload;
            const mappedMessage: WebSocketMessage = {
              action: WebSocketEvents.USER_TO_DROP_OFF,
              payload: userToDropOffPayload,
            };
            setLastMessage(mappedMessage);
            setLoading(false);
          }
        }
        else if ('error' in parsedMessage && parsedMessage.status === 401) {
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