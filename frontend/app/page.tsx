'use client';

import { ChatInterface } from '@/components/ChatInterface';

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-white dark:bg-gray-950">
      <ChatInterface />
    </main>
  );
}
