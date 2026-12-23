"use client";
import { runAi } from "@/actions/ai";
import { readJson } from "@/lib/ai-text.mjs";
import { createContext, useContext, useState } from "react";

const NetworkingEmailContext = createContext();

export const useNetworkingEmail = () => useContext(NetworkingEmailContext);

export function NetworkingEmailProvider({ children }) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generateEmailWithAI = async (data) => {
    try {
      setIsGenerating(true);

      const {
        senderName,
        recipientName,
        recipientCompany,
        recipientPosition,
        purpose,
        additionalDetails
      } = data;

      // Validate required fields
      if (!senderName) {
        throw new Error('Your name is required for AI generation');
      }

      if (!recipientName) {
        throw new Error('Recipient name is required for AI generation');
      }

      if (!purpose) {
        throw new Error('Email purpose is required for AI generation');
      }

      // Map the purpose code to a description
      const purposeMap = {
        'job_inquiry': 'Job Inquiry',
        'informational_interview': 'Informational Interview Request',
        'follow_up': 'Follow-up After Meeting',
        'introduction': 'Professional Introduction',
        'reconnection': 'Reconnection with Previous Contact',
        'referral': 'Referral Request',
        'other': 'Professional Networking'
      };

      const purposeDescription = purposeMap[purpose] || 'Professional Networking';
      // Create a detailed prompt for the AI
      const prompt = `
        Generate a professional networking email from ${senderName} to ${recipientName}
        ${recipientPosition ? `(${recipientPosition}` : ''}${recipientPosition && recipientCompany ? ' at ' : ''}${recipientCompany ? `${recipientCompany})` : recipientPosition ? ')' : ''}.
        
        This email is for the purpose of: ${purposeDescription}.
        
        ${additionalDetails ? `Additional context: ${additionalDetails}` : ''}
        
        IMPORTANT INSTRUCTIONS:
        - Generate COMPLETE, SPECIFIC content - NO placeholder text in square brackets
        - Do NOT use phrases like "[mention specific area]", "[insert details]", or any similar placeholder text
        - Write actual, concrete content that is ready to send
        - Be specific and professional, avoiding generic placeholders
        - If you need to mention company aspects, use general professional language like "your company's innovative approach" or "your team's work"
        
        The email should be professional, clear, and concise with:
        1. An appropriate subject line
        2. A professional greeting
        3. A brief introduction that clearly states who the sender is (if not already connected)
        4. A clear purpose statement with specific details
        5. Relevant details or requests (be specific, not generic)
        6. A polite closing with a clear call to action when appropriate
        7. A professional signature
        
        You must return the response as a valid JSON object only, with the following format:
        {
          "subject": "Subject line here",
          "generatedContent": "Full email body content here, including greeting and signature"
        }
        
        Do not include any text, explanations, or formatting outside of the JSON object.
        Remember: NO PLACEHOLDER TEXT IN SQUARE BRACKETS - generate complete, ready-to-send content.
      `;

      const aiResponse = await runAi(prompt);
      const parsedResponse = readJson(aiResponse);

      // Create a title from the purpose if not provided
      const title = `${purposeDescription} Email to ${recipientName}`;

      return {
        title,
        subject: parsedResponse.subject || title,
        generatedContent: parsedResponse.generatedContent.trim()
      };
    } catch (error) {
      console.error('Error generating networking email with AI:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <NetworkingEmailContext.Provider
      value={{
        isGenerating,
        generateEmailWithAI
      }}
    >
      {children}
    </NetworkingEmailContext.Provider>
  );
}
