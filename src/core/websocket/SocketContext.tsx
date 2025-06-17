// src/core/websocket/SocketContext.tsx
import { createContext, useContext, type ReactNode } from 'react';
import { useSocket, type UseSocketReturn } from './useSocket';

const SocketContext = createContext<UseSocketReturn | null>(null);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const socket = useSocket();
  return <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>;
};

export const useSocketContext = (): UseSocketReturn => {
  const context = useContext(SocketContext);
  if (!context) throw new Error('useSocketContext must be used within a <SocketProvider>');
  return context;
};