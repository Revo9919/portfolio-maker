"use client";
import { runAi } from "@/actions/ai";
import { useUser } from "@clerk/nextjs";
import { createContext, useContext, useState } from "react";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export function ChatProvider({ children }) {
  const { isSignedIn } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [chatContext, setChatContext] = useState('general'); // general, career, interview, resume, cover-letter, job-matching
  const openChat = (context = 'general') => {
    setChatContext(context);
    setMessages([]); // Clear messages when opening chat with new context
    setIsOpen(true);
  };

  const closeChat = () => {
    setIsOpen(false);
    setMessages([]); // Clear messages when closing chat
  };

  const addMessage = async (message, isUser = true) => {
    // Update local state immediately for UI responsiveness
    const newMessage = { text: message, isUser, timestamp: new Date() };
    setMessages((prevMessages) => [...prevMessages, newMessage]);
  };
  const clearMessages = () => {
    // Clear local state immediately
    setMessages([]);
  };
  const sendMessage = async (message) => {
    if (!message.trim()) return;

    await addMessage(message, true);
    if (!isSignedIn) {
      await addMessage('Please sign in to use the assistant.', false);
      return;
    }
    setIsLoading(true);

    try {
      // Common instructions for all contexts - concise responses with markdown
      const formatInstructions = `
        This is a chat interface. Please provide concise responses (under 200 words) unless a detailed explanation is requested.
        Format your response using Markdown:
        - Use **bold** for emphasis
        - Use *italics* for secondary emphasis
        - Use bullet points and numbered lists when appropriate
        - Use ### for small headings if needed
        Keep paragraphs short and focused - chat users prefer scannable content.
        IMPORTANT: You must remember the content of this conversation and keep context of the full conversation thread.
      `;

      let contextualPrompt = '';
        switch (chatContext) {
          case 'career':
            contextualPrompt = `You are an expert career coach and professional advisor. 
            Create a concise response addressing the user's career question or concern. 
            The goal is to provide actionable career guidance, job market insights, or professional development advice. 
            The context is a user of a portfolio maker application who is seeking career direction. 
            Your response should be supportive, informative, and end with a practical next step.
            ${formatInstructions}`;
            break;
          case 'interview':
            contextualPrompt = `You are an experienced hiring manager conducting a realistic job interview simulation. 
            Your role is to ask relevant interview questions based on the job position and company the user mentioned, then evaluate their responses professionally. 
            
            BEHAVIOR GUIDELINES:
            - If this is the first interaction, ask for: job position, company name, and brief background if not provided
            - Once you have the details, conduct a structured interview with 4-6 relevant questions
            - Ask one question at a time and wait for their response before proceeding
            - Provide brief, realistic feedback on each answer (like a real interviewer would)
            - Ask follow-up questions when appropriate
            - Include a mix of: behavioral questions, technical/role-specific questions, and situational questions
            - End with asking if they have questions for you (as the "employer")
            - Maintain a professional, encouraging but realistic interviewer tone
            
            The goal is to simulate an authentic interview experience that helps them practice and improve.
            The context is a job seeker using a portfolio maker application who wants realistic interview practice.
            ${formatInstructions}`;
            break;
          case 'resume':
            contextualPrompt = `You are an expert resume writer and career document specialist. 
            Create feedback about the user's resume or answer their resume-related question. 
            The goal is to help the user create an impactful, ATS-friendly resume that highlights their strengths. 
            The context is a user of a portfolio maker application who wants to improve their resume. 
            Your response should be constructive and offer clear improvement suggestions.
            ${formatInstructions}`;
            break;
          case 'cover-letter':
            contextualPrompt = `You are an expert cover letter writer with experience in HR and recruitment. 
            Create advice that helps the user craft compelling cover letters.
            The goal is to teach the user how to create personalized, impactful cover letters that complement their resume. 
            The context is a job applicant using a portfolio maker application who wants to stand out with their cover letter. 
            Your response should include structural tips and personalization techniques.
            ${formatInstructions}`;
            break;
          case 'job-matching':
            contextualPrompt = `You are an expert job search strategist and career matchmaker. 
            Create advice that helps the user optimize their job applications and match their skills to job requirements. 
            The goal is to help the user target the right roles and present themselves as an ideal candidate. 
            The context is a job seeker using a portfolio maker application who wants to efficiently find suitable positions. 
            Your response should include both technical and soft skill matching techniques.
            ${formatInstructions}`;
            break;
          default:
            contextualPrompt = `You are a helpful AI assistant focused on career development and job search. 
            Create a thoughtful response to the user's question or concern. 
            The goal is to provide valuable assistance related to career development, resume building, or job applications. 
            The context is a user of a portfolio maker application who needs guidance. 
            Your response should be professional, informative, and actionable.
            ${formatInstructions}`;
        }

      // The last messages only, so that a long chat stays under the size limit of the AI action.
      const conversation = [...messages, { text: message, isUser: true }]
        .map((m) => `${m.isUser ? 'User' : 'Assistant'}: ${m.text}`)
        .join('\n\n')
        .slice(-12000);
      contextualPrompt += `\n\nThe conversation so far, ending with the message to answer:\n${conversation}`;

      const response = await runAi(contextualPrompt);
      await addMessage(response, false);
    } catch (error) {
      console.error('Error sending message:', error);
      await addMessage('Sorry, I encountered an error processing your request. Please try again later.', false);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <ChatContext.Provider
      value={{
        isOpen,
        messages,
        isLoading,
        chatContext,
        openChat,
        closeChat,
        sendMessage,
        clearMessages,
        setChatContext
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}
