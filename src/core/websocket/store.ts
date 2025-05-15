// src/core/websocket/store.ts
import { create } from 'zustand';
import type { WebSocketMessage } from './events';
import { parseSocketMessage } from './socket';

export interface SocketState {
  connected: boolean;
  connectionStatus: number; // Según WebSocket API: 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED
  lastMessage: WebSocketMessage | null;
  messageHistory: WebSocketMessage[];

  // Acciones
  setConnectionStatus: (status: number) => void;
  setLastMessage: (message: MessageEvent) => void;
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

  setLastMessage: (message: MessageEvent) => {
    const parsedMessage = parseSocketMessage(message);

    if (parsedMessage) {
      set((state) => ({
        lastMessage: parsedMessage,
        messageHistory: [...state.messageHistory.slice(-99), parsedMessage]
      }));
    }
  },

  clearHistory: () => set({ messageHistory: [] }),
}));