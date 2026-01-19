'use client';

import { useState } from 'react';

interface HeaderProps {
  modelName: string;
}

export function Header({ modelName }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const html = document.documentElement;
    const isDarkMode = html.classList.toggle('dark');
    setIsDark(isDarkMode);
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  };

  const displayModel = modelName.split('/')[1] || modelName;

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-950">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {displayModel}
        </div>

        <button
          onClick={toggleTheme}
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          title="Toggle dark mode"
        >
          {isDark ? (
            <svg
              className="h-5 w-5 text-yellow-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
            </svg>
          ) : (
            <svg
              className="h-5 w-5 text-gray-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v2a1 1 0 11-2 0V3a1 1 0 011-1zm4.293 1.293a1 1 0 011.414 0l1.414 1.414a1 1 0 11-1.414 1.414L15.293 4.707a1 1 0 010-1.414zm2.828 2.828a1 1 0 011.414 0l1.414 1.414a1 1 0 01-1.414 1.414l-1.414-1.414a1 1 0 010-1.414zm.707 5.657a1 1 0 11-2 0v-2a1 1 0 112 0v2zm1.414 2.121a1 1 0 011.414 1.414l-1.414 1.414a1 1 0 01-1.414-1.414l1.414-1.414zM4.707 4.707a1 1 0 000 1.414L6.121 7.535a1 1 0 001.414-1.414L6.121 4.707a1 1 0 00-1.414 0zm7.071 7.071a1 1 0 11-1.414-1.414l1.414-1.414a1 1 0 111.414 1.414l-1.414 1.414zM3 10a1 1 0 11-2 0 1 1 0 012 0z"
                clipRule="evenodd"
              ></path>
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
