'use client';

interface TokenCounterProps {
  total: number;
}

export function TokenCounter({ total }: TokenCounterProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 px-4 py-2 dark:from-blue-900 dark:to-blue-800">
      <span className="text-xs font-medium text-blue-900 dark:text-blue-100">
        💭 Tokens Used
      </span>
      <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
        {total.toLocaleString()}
      </span>
    </div>
  );
}
