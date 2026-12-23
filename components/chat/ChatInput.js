"use client";
import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useChat } from '@/context/chat';

export default function ChatInput() {
  const [message, setMessage] = useState('');
  const { sendMessage, isLoading } = useChat();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      sendMessage(message);
      setMessage('');
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="border-t dark:border-gray-700 p-3 flex items-center gap-2 bg-white dark:bg-gray-800"
    >
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message"
        aria-label="Your message"
        className="flex-1 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        disabled={isLoading}
      />
      <Button 
        type="submit" 
        size="icon" 
        className="rounded-full h-10 w-10 bg-primary hover:bg-primary/90 text-white"
        disabled={!message.trim() || isLoading}
      >
        {isLoading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <Send size={18} />
        )}
        <span className="sr-only">Send message</span>
      </Button>
    </form>
  );
}
