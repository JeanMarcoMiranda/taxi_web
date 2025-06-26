// Eventos de autenticación
export const WebSocketEvents = {
  GETSERVICESBYFILTER: 'admin.services',
  GETALLCONNECTEDDRIVERS: 'admin.map',
  GETDRIVERDETAILS: 'admin.user.details',
  ASSINGSERVICE: 'admin.send.service',
  CANCELSERVICE: 'admin.cancel.service',
  SIGNIN: 'signin',
  SIGNOUT: 'signout',
  REGISTER_CONNECTION: 'register.connection',

  // Responses
  SIGNIN_SUCCESS: 'signin_success',
  SIGNIN_ERROR: 'signin_error',
  GETACTIVESERVICES_SUCCESS: 'get_active_services',
  GETCOMPLETEDSERVICES_SUCCESS: 'get_completed_services',
  GETDRIVERDETAILS_SUCCESS: 'get_driver_details',
  GETCONNECTEDDRIVERS_SUCCESS: 'get_connected_drivers',
  USER_ONLINE: 'admin.event.online',
  USER_UPDATE_LOCATION: 'admin.event.updateLocation',
  USER_TO_PICK_UP: 'admin.event.toPickUp',
  USER_WAITING: 'admin.event.waiting',
  USER_TO_DROP_OFF: 'admin.event.toDropOff',
  CANCEL_SERVICE_SUCCESS: 'cancel_service',
  ADMIN_EVENT_ONLINE: 'admin.event.online',
  ADMIN_EVENT_OFFLINE: 'admin.event.offline',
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

export interface AssingServicePayload {
  userId: number;
  serviceId: number;
  token: string;
  clientName: string;
  clientPhone: string;
  clientPickupAddress: string;
  clientPickupCity: string;
  clientPickupZip: string;
  clientPickupCountry: string;
}

export interface GetAllConnectedDriversPayload {
  token: string;
}

export interface RegisterConnectionPayload {
  token: string;
}

export interface GetDriverDetailsPayload {
  userId: number;
  token: string;
}

export interface CancelServicePayload {
  userId: number
  serviceId: number
  token: string
}

// Tipos para lo mensajes recibidos
export type WebSocketResponse =
  SignInSuccessPayload |
  SignInErrorPayload |
  ServicesFilteredPayload |
  UserOnlinePayload |
  GetAllConnectedDriversPayload |
  RegisterConnectionPayload |
  CancelServiceSuccessPayload

export interface UserOnlinePayload {
  userId: number
}

export interface UserUpdateLocationPayload {
  userId: number;
  latitude: number;
  longitude: number;
}

export interface SignInSuccessPayload {
  status: number;
  data: {
    token: string;
    user: User;
  };
}

export interface CancelServiceSuccessPayload {
  status: number;
  data: {
    message: string
  }
}

export interface SignInErrorPayload {
  status: number;
  error: string;
}

export interface ServicesFilteredPayload {
  status: number;
  data: {
    allActiveServices: Service[];
  }
}

export interface GetAllConnectedDriversSuccessPayload {
  status: number;
  data: {
    allUsers: Driver[];
  };
}

export interface GetDriverDetailsSuccessPayload {
  status: number,
  data: DriverDetailAndConnectionInfo
}

export interface DriverDetail {
  id_user: number;
  id_service: number | null;
  taxi_number: string;
  make: string;
  model: string;
  plate: string;
  driver_name: string;
  driver_lastname: string;
  presence_status: string;
  service_status?: string;
  client_name?: string;
  client_phone?: string;
  client_pickup_address?: string;
  client_pickup_city?: string;
  client_pickup_zip?: string;
  client_pickup_country: string;
  created_at?: string
}

export interface DriverDetailAndConnectionInfo {
  userDetails: DriverDetail;
  totalConnectionTime: string;
  totalServices: number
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
  id_user: number;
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

export interface Driver {
  id: number
  taxi_number: string
  make: string
  model: string
  plate: string
  driver_name: string
  driver_lastname: string
  presence_status: 'online' | 'offline' | 'to_pick_up' | 'waiting' | 'to_drop_off';
  latitude: number;
  longitude: number;
  totalServices: number;
  totalConnectionTime: number;
}