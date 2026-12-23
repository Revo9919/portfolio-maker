"use client";
import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { User, Bot } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function ChatMessage({ message }) {
  const { text, isUser, timestamp } = message;

  // Format relative time (e.g., "5 minutes ago")
  const formattedTime = formatDistanceToNow(new Date(timestamp), { addSuffix: true });

  return (
    <div className={`flex mb-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[75%] items-start ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div
          className={`flex items-center justify-center rounded-full h-8 w-8 flex-shrink-0 
            ${isUser ? 'ml-2 bg-primary/10' : 'mr-2 bg-gray-200 dark:bg-gray-700'}`}
        >
          {isUser ? <User size={16} /> : <Bot size={16} />}
        </div>
        <div
          className={`rounded-xl px-4 py-3 ${
            isUser
              ? 'bg-primary text-white rounded-tr-none'
              : 'bg-gray-100 text-gray-900 rounded-tl-none dark:bg-slate-800 dark:text-gray-100'
          }`}
        >
          {isUser ? (
            <div className="whitespace-pre-wrap">{text}</div>
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <ReactMarkdown>{text}</ReactMarkdown>
            </div>
          )}
          <div 
            className={`text-xs mt-1 ${
              isUser ? 'text-primary-foreground/80' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {formattedTime}
          </div>
        </div>
      </div>
    </div>
  );
}