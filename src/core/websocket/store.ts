// src/core/websocket/store.ts
import { create } from 'zustand';
import type { WebSocketMessage } from './events';

export interface SocketState {
  connected: boolean;
  connectionStatus: number; // Según WebSocket API: 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
  lastMessage: WebSocketMessage | null;
  messageHistory: WebSocketMessage[];

  // Acciones
  setConnectionStatus: (status: number) => void;
  setLastMessage: (message: WebSocketMessage) => void;
  clearHistory: () => void;
}

export const useSocketStore = create<SocketState>((set) => ({
  connected: false,
  connectionStatus: 0,
  lastMessage: null,
  messageHistory: [],

  setConnectionStatus: (status: number) => set({
    connectionStatus: status,
    connected: status === 1
  }),

  setLastMessage: (message: WebSocketMessage) => {
    set((state) => ({
      lastMessage: message,
      payload: message.payload,
      messageHistory: [...state.messageHistory.slice(-99), message]
    }));
  },

  clearHistory: () => set({ messageHistory: [] }),
}));