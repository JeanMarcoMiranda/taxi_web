// Eventos de autenticación
export const WebSocketEvents = {
  SIGNIN: 'signin',
  SIGNOUT: 'signout',
  SIGNIN_SUCCESS: 'signin_success',
  SIGNIN_ERROR: 'signin_error',
} as const;

// Tipo para las claves de WebSocketEvents
export type WebSocketEventType = typeof WebSocketEvents[keyof typeof WebSocketEvents];

// Tipos para los mensajes
export interface WebSocketMessage<T = unknown> {
  action: WebSocketEventType;
  payload: T;
}

// Tipos para payloads específicos
export interface SignInPayload {
  login: string;
  password: string;
}

// Tipos para lo mensajes recibidos
export type WebSocketResponse = SignInSuccessPayload | SignInErrorPayload;

export interface SignInSuccessPayload {
  status: number;
  data: {
    token: string;
    user: User;
  };
}

export interface SignInErrorPayload {
  status: number;
  error: string;
}

// Interfaces para modelos de datos
export interface User {
  id: number;
  name: string;
  lastname: string;
  username: string;
  email: string;
  password_hash: string;
  account_status: string;
  presence_status: 'online' | 'offline' | 'away';
  is_admin: boolean;
  created_at: string;
  make: string;
  model: string;
  color: string;
  plate: string;
  number: string;
  latitude: number;
  longitude: number;
}