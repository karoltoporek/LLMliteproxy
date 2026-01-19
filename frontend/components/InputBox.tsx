'use client';

import { ModelSelector } from './ModelSelector';

interface InputBoxProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  isLoading: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
}

export function InputBox({
  value,
  onChange,
  onSend,
  isLoading,
  selectedModel,
  onModelChange,
}: InputBoxProps) {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div className="space-y-2">
      <ModelSelector
        selectedModel={selectedModel}
        onModelChange={onModelChange}
      />

      <div className="flex gap-2">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message... (Shift+Enter for new line)"
          disabled={isLoading}
          rows={3}
          className="flex-1 resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-400 dark:disabled:bg-gray-900"
        />
        <button
          onClick={onSend}
          disabled={isLoading || !value.trim()}
          className="flex items-center justify-center rounded-lg bg-blue-500 px-4 py-3 font-medium text-white hover:bg-blue-600 disabled:bg-gray-300 dark:disabled:bg-gray-700 transition-colors"
        >
          {isLoading ? (
            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
