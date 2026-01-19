'use client';

import { useState, useRef, useEffect } from 'react';
import { useChatStore } from '@/lib/store';
import { AVAILABLE_MODELS, countTokens, sendMessage } from '@/lib/models';
import { ChatMessage } from './ChatMessage';
import { ModelSelector } from './ModelSelector';
import { TokenCounter } from './TokenCounter';
import { InputBox } from './InputBox';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function ChatInterface() {
  const {
    conversations,
    currentConversationId,
    selectedModel,
    isLoading,
    setSelectedModel,
    setIsLoading,
    addMessageToConversation,
    createConversation,
    getTotalTokens,
    getCurrentConversation,
  } = useChatStore();

  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize first conversation if none exists
  useEffect(() => {
    if (conversations.length === 0) {
      createConversation(selectedModel);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [getCurrentConversation()?.messages]);

  const currentConversation = getCurrentConversation();
  const messages = currentConversation?.messages || [];

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !currentConversationId) return;

    const userMessageId = `msg-${Date.now()}`;
    const userMessage = {
      id: userMessageId,
      role: 'user' as const,
      content: inputValue,
      timestamp: Date.now(),
      tokens: {
        prompt: countTokens(inputValue, selectedModel),
        completion: 0,
        total: countTokens(inputValue, selectedModel),
      },
    };

    addMessageToConversation(currentConversationId, userMessage);
    const messageContent = inputValue;
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await sendMessage(selectedModel, [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: 'user', content: messageContent },
      ]);

      const assistantMessage = {
        id: `msg-${Date.now()}-assistant`,
        role: 'assistant' as const,
        content: response.response,
        timestamp: Date.now(),
        tokens: {
          prompt: response.promptTokens,
          completion: response.completionTokens,
          total: response.promptTokens + response.completionTokens,
        },
      };

      addMessageToConversation(currentConversationId, assistantMessage);
    } catch (error) {
      const errorMessage = {
        id: `msg-${Date.now()}-error`,
        role: 'assistant' as const,
        content: `**Error:** ${error instanceof Error ? error.message : 'Failed to get response'}`,
        timestamp: Date.now(),
        tokens: { prompt: 0, completion: 0, total: 0 },
      };
      addMessageToConversation(currentConversationId, errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full w-full bg-white dark:bg-gray-950">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Chat Area */}
      <div className="flex flex-1 flex-col">
        {/* Header */}
        <Header
          modelName={selectedModel}
        />

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-4">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Welcome to LiteCopilot
                  </h2>
                  <p className="mt-3 text-gray-600 dark:text-gray-400">
                    Start a new conversation or select a model to begin
                  </p>
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))
            )}
            {isLoading && (
              <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: '0ms' }}></div>
                <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: '150ms' }}></div>
                <div className="h-2 w-2 animate-bounce rounded-full bg-blue-500" style={{ animationDelay: '300ms' }}></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Bottom Area */}
        <div className="border-t border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl space-y-3">
            {/* Token Counter */}
            {messages.length > 0 && <TokenCounter total={getTotalTokens()} />}

            {/* Input Box */}
            <InputBox
              value={inputValue}
              onChange={setInputValue}
              onSend={handleSendMessage}
              isLoading={isLoading}
              selectedModel={selectedModel}
              onModelChange={setSelectedModel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
