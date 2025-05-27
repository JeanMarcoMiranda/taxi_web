import { useCallback, useEffect } from 'react';
import {
  WebSocketEvents,
  type UserOnlinePayload,
  type UserUpdateLocationPayload,
  type User,
  type AssingServicePayload,
} from '@/core/websocket/events';
import { useSocket } from '@/core/websocket/useSocket';
import { useSocketStore } from '@/core/websocket/store';
import { useDriversStore } from '../store';
import { useAuthStore } from '@/features/auth/store';
import { ReadyState } from 'react-use-websocket';

export interface UseDriversSocketReturn {
  drivers: User[] | null;
  isLoading: boolean;
  error: string | null;
  clearDrivers: () => void;
  assignService: (payload: Omit<AssingServicePayload, 'token'>) => void;
}

export const useDriversSocket = (): UseDriversSocketReturn => {
  const { lastMessage } = useSocketStore();
  const { drivers, isLoading, error, addDriver, updateDriverLocation, setLoading, setError, clearDrivers } =
    useDriversStore();
  const { send, readyState } = useSocket();
  const { token } = useAuthStore();

  // Manejar mensajes de WebSocket relacionados con conductores
  useEffect(() => {
    if (!lastMessage) return;

    if (lastMessage.action === WebSocketEvents.USER_ONLINE) {
      const { userId } = lastMessage.payload as UserOnlinePayload;
      setLoading(true);
      setError(null);

      // Crear un objeto User temporal (puedes ajustar esto según los datos reales del servidor)
      const newDriver: User = {
        id: userId,
        name: '',
        lastname: '',
        username: '',
        email: '',
        password_hash: '',
        account_status: 'active',
        presence_status: 'online',
        is_admin: false,
        created_at: new Date().toISOString(),
        make: '',
        model: '',
        color: '',
        plate: '',
        number: '',
        latitude: 0,
        longitude: 0,
      };

      // Verificar si el conductor ya existe para evitar duplicados
      if (!drivers || !drivers.some((driver) => driver.id === userId)) {
        addDriver(newDriver);
      } else {
        console.warn(`Conductor con userId ${userId} ya existe en la lista`);
      }
      setLoading(false);
    } else if (lastMessage.action === WebSocketEvents.USER_UPDATE_LOCATION) {
      const { userId, latitude, longitude } = lastMessage.payload as UserUpdateLocationPayload;
      setLoading(true);
      setError(null);

      // Verificar si el conductor existe antes de actualizar
      if (drivers && drivers.some((driver) => driver.id === userId)) {
        updateDriverLocation(userId, latitude, longitude);
      } else {
        setError(`No se encontró conductor con userId ${userId} para actualizar ubicación`);
      }
      setLoading(false);
    } else {
      console.warn('Mensaje WebSocket no manejado:', lastMessage);
    }
  }, [lastMessage, drivers, addDriver, updateDriverLocation, setLoading, setError]);

  // Enviar mensaje para asignar un servicio a un conductor
  const assignService = useCallback(
    (payload: Omit<AssingServicePayload, 'token'>): void => {
      if (readyState !== ReadyState.OPEN) {
        setError('No se puede asignar servicio: WebSocket no está conectado');
        return;
      }
      if (!token) {
        setError('No se puede asignar servicio: Token no disponible');
        return;
      }
      setLoading(true);
      setError(null);
      const fullPayload: AssingServicePayload = { ...payload, token };
      send(WebSocketEvents.ASSINGSERVICE, fullPayload);
    },
    [send, readyState, token, setLoading, setError]
  );

  return {
    drivers,
    isLoading,
    error,
    clearDrivers,
    assignService
  };
};