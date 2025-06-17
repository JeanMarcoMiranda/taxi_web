// src/features/auth/services/auth-socket.ts
import { useCallback, useEffect } from 'react';
import {
  WebSocketEvents,
  type SignInPayload,
  type SignInSuccessPayload,
  type SignInErrorPayload,
} from '@/core/websocket/events';
import { useAuthStore } from '../store';
import { useSocketStore } from '@/core/websocket/store';
import { useNavigate } from 'react-router-dom';
import { useSocketContext } from '@/core/websocket/SocketContext';

export interface UseAuthSocketReturn {
  login: (login: string, password: string) => void;
  logout: () => void;
  error: string | null;
  isLoading: boolean;
}

export const useAuthSocket = (): UseAuthSocketReturn => {
  const { send, readyState } = useSocketContext();
  const { setUser, setToken, setError, setLoading, error, isLoading, logout: authLogout } =
    useAuthStore();
  const { lastMessage } = useSocketStore();
  const navigate = useNavigate();

  // Login vía WebSocket
  const login = useCallback(
    (login: string, password: string): void => {
      if (readyState !== 1) {
        setError('No se puede iniciar sesión: WebSocket no está conectado');
        return;
      }
      setLoading(true);
      setError(null);
      const payload: SignInPayload = { login, password };
      send(WebSocketEvents.SIGNIN, payload);
    },
    [send, readyState, setLoading, setError]
  );

  // Logout vía WebSocket
  const logout = useCallback((): void => {
    send(WebSocketEvents.SIGNOUT, {});
    authLogout();
  }, [send, authLogout]);

  // Manejar respuestas de autenticación
  useEffect(() => {
    if (!lastMessage) return;

    switch (lastMessage.action) {
      case WebSocketEvents.SIGNIN_SUCCESS: {
        const { data } = lastMessage.payload as SignInSuccessPayload;
        setUser(data.user);
        setToken(data.token);
        setLoading(false);
        setError(null);
        navigate('/dashboard');
        break;
      }
      case WebSocketEvents.SIGNIN_ERROR: {
        const { error } = lastMessage.payload as SignInErrorPayload;
        setError(error);
        setLoading(false);
        break;
      }
    }
  }, [lastMessage, setUser, setToken, setError, setLoading]);

  return {
    login,
    logout,
    error,
    isLoading
  };
};