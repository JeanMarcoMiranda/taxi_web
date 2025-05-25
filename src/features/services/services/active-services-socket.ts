import { useCallback, useEffect } from 'react';
import { useSocket } from '@/core/websocket/useSocket';
import {
  WebSocketEvents,
  type GetServicesByFilterPayload,
  type ActiveServicesFilteredPayload,
  type Service,
  type SignInErrorPayload,
} from '@/core/websocket/events';
import { useSocketStore } from '@/core/websocket/store';
import { useAuthStore } from '@/features/auth/store';
import { useServicesStore } from '../store';

export interface UseServicesSocketReturn {
  fetchActiveServices: (filter: GetServicesByFilterPayload['filter']) => void;
  activeServices: Service[] | null;
  isLoading: boolean;
  error: string | null;
  clearServices: () => void;
}

export const useActiveServicesSocket = (): UseServicesSocketReturn => {
  const { send, readyState } = useSocket();
  const { token, logout } = useAuthStore();
  const { lastMessage } = useSocketStore();
  const { setActiveServices, setLoading, setError, activeServices, isLoading, error, clearServices } =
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

  // Manejar respuestas de servicios
  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.action === WebSocketEvents.GETACTIVESERVICES_SUCCESS) {
      const { data, status } = lastMessage.payload as ActiveServicesFilteredPayload;
      if (status === 200 && data?.allActiveServices) {
        setActiveServices(data.allActiveServices);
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
  }, [lastMessage, setActiveServices, setLoading, setError]);

  return {
    fetchActiveServices: fetchServices,
    activeServices: activeServices,
    isLoading,
    error,
    clearServices,
  };
};