"use client";
import { Button } from '@/components/ui/button';
import { useChat } from '@/context/chat';
import { MessageSquare } from 'lucide-react';

export default function ChatButton() {
  const { isOpen, openChat } = useChat();
  if (isOpen) return null;

  return (
    <Button
      onClick={() => openChat('general')}
      className="fixed bottom-6 right-6 z-40 h-12 w-12 rounded-full p-0 shadow-md print:hidden"
      aria-label="Open the assistant"
      title="Open the assistant"
    >
      <MessageSquare className="h-5 w-5" />
    </Button>
  );
}
