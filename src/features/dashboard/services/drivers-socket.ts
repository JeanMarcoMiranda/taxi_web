// src/features/drivers/drivers-socket.ts
import { useCallback, useEffect, useRef } from 'react';
import {
  WebSocketEvents,
  type UserOnlinePayload,
  type UserUpdateLocationPayload,
  type Driver,
  type AssingServicePayload,
  type GetAllConnectedDriversSuccessPayload,
  type GetAllConnectedDriversPayload,
} from '@/core/websocket/events';
import { useSocketStore } from '@/core/websocket/store';
import { useDriversStore } from '../store';
import { useAuthStore } from '@/features/auth/store';
import { ReadyState } from 'react-use-websocket';
import { useSocketContext } from '@/core/websocket/SocketContext';

export interface UseDriversSocketReturn {
  drivers: Driver[] | null;
  isLoading: boolean;
  error: string | null;
  clearDrivers: () => void;
  assignService: (payload: Omit<AssingServicePayload, 'token'>) => void;
}

export const useDriversSocket = (): UseDriversSocketReturn => {
  const { lastMessage } = useSocketStore();
  const { drivers, isLoading, error, addDriver, updateDriverLocation, setDrivers, setLoading, setError, clearDrivers, updateDriverPresenceStatus } =
    useDriversStore();
  const { send, readyState } = useSocketContext();
  const { token } = useAuthStore();
  const hasRequestedDrivers = useRef(false); // Controlar si GETALLCONNECTEDDRIVERS ya se envió

  // Enviar GETALLCONNECTEDDRIVERS al montar el hook (solo una vez)
  useEffect(() => {
    if (readyState === ReadyState.OPEN && token && !hasRequestedDrivers.current) {
      hasRequestedDrivers.current = true;
      setLoading(true);
      setError(null);
      const payload: GetAllConnectedDriversPayload = { token };
      send(WebSocketEvents.GETALLCONNECTEDDRIVERS, payload);
    } else if (!token) {
      setError('No se puede obtener conductores: Token no disponible');
      setLoading(false);
    } else if (readyState !== ReadyState.OPEN) {
      setError('No se puede obtener conductores: WebSocket no está conectado');
      setLoading(false);
    }
  }, [readyState, token, send]); // Dependencias optimizadas

  // Manejadores de eventos WebSocket
  const eventHandlers: Record<string, (payload: any) => void> = {
    [WebSocketEvents.USER_ONLINE]: (payload: UserOnlinePayload) => {
      const { userId } = payload;
      setLoading(true);
      setError(null);

      // Crear un objeto Driver temporal
      const newDriver: Driver = {
        id: userId,
        taxi_number: '',
        make: '',
        model: '',
        plate: '',
        driver_name: '',
        driver_lastname: '',
        presence_status: 'online',
        latitude: 0,
        longitude: 0,
      };

      const driverExists = drivers?.some(driver => driver.id === userId);

      if (driverExists) {
        updateDriverPresenceStatus(userId, 'online');
      } else {
        addDriver(newDriver);
      }
      setLoading(false);
    },

    [WebSocketEvents.USER_UPDATE_LOCATION]: (payload: UserUpdateLocationPayload) => {
      const { userId, latitude, longitude } = payload;
      setLoading(true);
      setError(null);

      if (drivers && drivers.some((driver) => driver.id === userId)) {
        updateDriverLocation(userId, latitude, longitude);
      } else {
        setError(`No se encontró conductor con userId ${userId} para actualizar ubicación`);
      }
      setLoading(false);
    },

    [WebSocketEvents.GETCONNECTEDDRIVERS_SUCCESS]: (payload: GetAllConnectedDriversSuccessPayload) => {
      setLoading(true);
      setError(null);

      if (payload.status === 200 && payload.data?.allUsers) {
        // Actualizar solo si hay cambios significativos
        const newDrivers = payload.data.allUsers;
        if (
          !drivers ||
          newDrivers.length !== drivers.length ||
          newDrivers.some((newDriver) => !drivers.some((d) => d.id === newDriver.id))
        ) {
          setDrivers(newDrivers);
        }
      } else {
        setError('Error al obtener conductores conectados: Payload inválido');
      }
      setLoading(false);
    },

    [WebSocketEvents.ADMIN_EVENT_OFFLINE]: (payload: { userId: number }) => {
      const { userId } = payload;
      setLoading(true);
      setError(null);

      if (drivers?.some(driver => driver.id === userId)) {
        updateDriverPresenceStatus(userId, 'offline');
      } else {
        console.warn(`No se encontró conductor con id ${userId} para marcarlo como offline`);
      }
      setLoading(false);
    },
  };

  // Manejar mensajes de WebSocket
  useEffect(() => {
    if (!lastMessage) return;
    const handler = eventHandlers[lastMessage.action];
    if (handler) {
      handler(lastMessage.payload);
    } else {
      console.warn('Mensaje WebSocket no manejado:', lastMessage);
    }
  }, [lastMessage, addDriver, updateDriverLocation, setDrivers, setLoading, setError]); // Quitar 'drivers' de dependencias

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
    [send, readyState, token]
  );

  return {
    drivers,
    isLoading,
    error,
    clearDrivers,
    assignService,
  };
};