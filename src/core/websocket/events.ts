// Eventos de autenticación
export const WebSocketEvents = {
  GETSERVICESBYFILTER: 'admin.services',
  SIGNIN: 'signin',
  SIGNOUT: 'signout',

  // Responses
  SIGNIN_SUCCESS: 'signin_success',
  SIGNIN_ERROR: 'signin_error',
  GETACTIVESERVICES_SUCCESS: 'get_active_services',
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

export interface GetServicesByFilterPayload {
  filter: "done" | "pending" | "all" | "active";
  token: string;
}

// Tipos para lo mensajes recibidos
export type WebSocketResponse = SignInSuccessPayload | SignInErrorPayload | ActiveServicesFilteredPayload;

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

export interface ActiveServicesFilteredPayload {
  status: number;
  data: {
    allActiveServices: Service[];
  }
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

export interface Service {
  id_service: number;
  taxi_number: string;
  driver_name: string;
  driver_lastname: string;
  service_status: string;
  client_name: string;
  client_phone: string;
  client_pickup_address: string;
  client_pickup_city: string;
  client_pickup_zip: string;
  client_pickup_country: string;
  created_at: string;
}