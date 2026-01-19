'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  tokens?: {
    prompt: number;
    completion: number;
    total: number;
  };
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  model: string;
  createdAt: number;
  updatedAt: number;
}

interface ChatStore {
  conversations: Conversation[];
  currentConversationId: string | null;
  selectedModel: string;
  isLoading: boolean;
  
  createConversation: (model: string) => string;
  deleteConversation: (id: string) => void;
  updateConversationTitle: (id: string, title: string) => void;
  setCurrentConversation: (id: string) => void;
  addMessageToConversation: (conversationId: string, message: ChatMessage) => void;
  setSelectedModel: (model: string) => void;
  setIsLoading: (loading: boolean) => void;
  getCurrentConversation: () => Conversation | null;
  getTotalTokens: () => number;
}

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      conversations: [],
      currentConversationId: null,
      selectedModel: 'github_copilot/gpt-4o',
      isLoading: false,
      
      createConversation: (model: string) => {
        const id = `conv-${Date.now()}`;
        const conversation: Conversation = {
          id,
          title: 'New Chat',
          messages: [],
          model,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        set((state) => ({
          conversations: [conversation, ...state.conversations],
          currentConversationId: id,
        }));
        return id;
      },
      
      deleteConversation: (id: string) => {
        set((state) => {
          const conversations = state.conversations.filter((c) => c.id !== id);
          let currentConversationId = state.currentConversationId;
          if (currentConversationId === id) {
            currentConversationId = conversations[0]?.id || null;
          }
          return { conversations, currentConversationId };
        });
      },
      
      updateConversationTitle: (id: string, title: string) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === id ? { ...c, title, updatedAt: Date.now() } : c
          ),
        }));
      },
      
      setCurrentConversation: (id: string) => {
        set({ currentConversationId: id });
      },
      
      addMessageToConversation: (conversationId: string, message: ChatMessage) => {
        set((state) => ({
          conversations: state.conversations.map((c) =>
            c.id === conversationId
              ? {
                  ...c,
                  messages: [...c.messages, message],
                  updatedAt: Date.now(),
                  title:
                    c.messages.length === 0
                      ? message.content.slice(0, 50)
                      : c.title,
                }
              : c
          ),
        }));
      },
      
      setSelectedModel: (model: string) => set({ selectedModel: model }),
      
      setIsLoading: (loading: boolean) => set({ isLoading: loading }),
      
      getCurrentConversation: () => {
        const state = get();
        return state.conversations.find((c) => c.id === state.currentConversationId) || null;
      },
      
      getTotalTokens: () => {
        const state = get();
        const conversation = state.getCurrentConversation();
        return conversation?.messages.reduce((sum, m) => sum + (m.tokens?.total || 0), 0) || 0;
      },
    }),
    {
      name: 'litecopilot-storage',
    }
  )
);
