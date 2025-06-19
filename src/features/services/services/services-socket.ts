import { useCallback, useEffect } from 'react';
import {
  WebSocketEvents,
  type GetServicesByFilterPayload,
  type ServicesFilteredPayload,
  type Service,
  type SignInErrorPayload,
  type CancelServicePayload,
} from '@/core/websocket/events';
import { useSocketStore } from '@/core/websocket/store';
import { useAuthStore } from '@/features/auth/store';
import { useServicesStore } from '../store';
import { useSocketContext } from '@/core/websocket/SocketContext';

export interface UseServicesSocketReturn {
  fetchServices: (filter: GetServicesByFilterPayload['filter']) => void;
  services: Service[] | null;
  isLoading: boolean;
  isLoadingCancel: boolean;
  error: string | null;
  clearServices: () => void;
  cancelService: (serviceId: number, userId: number) => void;
}

export const useServicesSocket = (): UseServicesSocketReturn => {
  const { send, readyState } = useSocketContext();
  const { token, logout } = useAuthStore();
  const { lastMessage } = useSocketStore();
  const { setServices, setLoading, setError, services, isLoading, error, clearServices, isLoadingCancel, setLoadingCancel } =
    useServicesStore();

  // Fetch services vía WebSocket
  const fetchServices = useCallback(
    (filter: GetServicesByFilterPayload['filter']): void => {
      if (readyState !== 1) {
        setError('No se puede obtener servicios: WebSocket no está conectado');
        return;
      }
      if (!token) {
        setError('No se puede obtener servicios: Token no disponible');
        return;
      }
      setLoading(true);
      setError(null);
      const payload: GetServicesByFilterPayload = { filter, token };
      send(WebSocketEvents.GETSERVICESBYFILTER, payload);
    },
    [send, readyState, token, setLoading, setError]
  );

  const cancelService = useCallback(
    (serviceId: number, userId: number): void => {
      if (readyState !== 1) {
        setError('No se puede obtener servicios: WebSocket no está conectado');
        return;
      }
      if (!token) {
        setError('No se puede obtener servicios: Token no disponible');
        return;
      }
      setLoadingCancel(true)
      const payload: CancelServicePayload = { token, serviceId, userId }
      send(WebSocketEvents.CANCELSERVICE, payload)
    },
    [send, readyState, token, setLoadingCancel, setError]
  )

  // Manejar respuestas de servicios
  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.action === WebSocketEvents.GETACTIVESERVICES_SUCCESS) {
      const { data, status } = lastMessage.payload as ServicesFilteredPayload;
      if (status === 200 && data?.allActiveServices) {
        setServices(data.allActiveServices);
        setLoading(false);
        setError(null);
      } else {
        setError('Error al obtener servicios: Datos inválidos');
        setLoading(false);
      }
    } else if (lastMessage.action === WebSocketEvents.SIGNIN_ERROR) {
      const { error } = lastMessage.payload as SignInErrorPayload;
      setLoading(false);
      if (error === "Invalid Admin credentials") {
        setError('Error de autenticación: Credenciales inválidas');
        logout();
      }
    } else {
      console.warn('Mensaje WebSocket no manejado:', lastMessage);
    }
  }, [lastMessage, setServices, setLoading, setError]);

  return {
    services: services,
    isLoading,
    isLoadingCancel,
    error,
    fetchServices: fetchServices,
    clearServices,
    cancelService
  };
};