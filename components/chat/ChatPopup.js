"use client";
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useChat } from '@/context/chat';
import { Bot, Briefcase, FileCheck, FileText, MessageSquare, Sparkles, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';

export default function ChatPopup() {
  const { isOpen, closeChat, messages, chatContext, setChatContext, clearMessages } = useChat();
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Return null if chat is not open
  if (!isOpen) {
    return null;
  }

  // Get context-specific title
  const getContextTitle = () => {
    switch (chatContext) {
      case 'career':
        return 'AI Career Advisor';
      case 'interview':
        return 'AI Interview Helper';
      case 'resume':
        return 'Resume Assistant';
      case 'cover-letter':
        return 'Cover Letter Assistant';
      case 'job-matching':
        return 'Job Matching Assistant';
      default:
        return 'AI Assistant';
    }
  };

  // Get context-specific icon
  const ContextIcon = () => {
    switch (chatContext) {
      case 'career':
        return <Sparkles className="h-5 w-5 text-primary" />;
      case 'interview':
        return <MessageSquare className="h-5 w-5 text-primary" />;
      case 'resume':
        return <FileText className="h-5 w-5 text-primary" />;
      case 'cover-letter':
        return <FileCheck className="h-5 w-5 text-primary" />;
      case 'job-matching':
        return <Briefcase className="h-5 w-5 text-primary" />;
      default:
        return <Sparkles className="h-5 w-5 text-primary" />;
    }
  };

  // Generate welcome message
  const welcomeMessage = () => {
    if (messages.length === 0) {
      switch (chatContext) {
        case 'career':
          return 'What would you like to know about your career?';
        case 'interview':
          return 'Which position and company is the interview for, and what is your background? I will ask you one question at a time.';
        case 'resume':
          return 'Paste a part of your resume, or ask a question about it.';
        case 'cover-letter':
          return 'What should your cover letter say, and who is it for?';
        case 'job-matching':
          return 'What kind of job are you looking for, and what can you do?';
        default:
          return 'Ask about your career, resume, cover letter or an interview.';
      }
    }
    return null;
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col rounded-2xl shadow-2xl bg-white dark:bg-gray-800 w-full max-w-md h-[600px] max-h-[80vh] border border-gray-200 dark:border-gray-700 animate-slide-in">
      {/* Header */}      <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
        <div className="flex items-center gap-2">
          <ContextIcon />
          <h3 className="font-bold text-lg">{getContextTitle()}</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={clearMessages}
            title="Clear conversation"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trash-2"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
            <span className="sr-only">Clear chat</span>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={closeChat}
            title="Close chat"
          >
            <X size={16} />
            <span className="sr-only">Close chat</span>
          </Button>
        </div>
      </div>

      {/* Context tabs */}
      <Tabs
        value={chatContext}
        className="px-2 py-2 border-b dark:border-gray-700"
        onValueChange={(value) => setChatContext(value)}
      >
        <TabsList className="w-full grid grid-cols-5 h-8 bg-muted/30">
          <TabsTrigger value="career" className="text-xs">Career</TabsTrigger>
          <TabsTrigger value="interview" className="text-xs">Interview</TabsTrigger>
          <TabsTrigger value="resume" className="text-xs">Resume</TabsTrigger>
          <TabsTrigger value="cover-letter" className="text-xs">Cover Letter</TabsTrigger>
          <TabsTrigger value="job-matching" className="text-xs">Jobs</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Messages container */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900/50">
        {welcomeMessage() && (
          <div className="flex mb-4 justify-start">
            <div className="flex max-w-[75%] items-start">
              <div className="flex items-center justify-center rounded-full h-8 w-8 flex-shrink-0 mr-2 bg-gray-200 dark:bg-gray-700">
                <Bot size={16} />
              </div>
              <div className="rounded-xl px-4 py-3 bg-gray-100 text-gray-900 rounded-tl-none dark:bg-slate-800 dark:text-gray-100 dark:rounded-tl-none">
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown>{welcomeMessage()}</ReactMarkdown>
                </div>
                <div className="text-xs mt-1 text-gray-500 dark:text-gray-400">
                  just now
                </div>
              </div>
            </div>
          </div>
        )}

        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <ChatInput />
    </div>
  );
}
