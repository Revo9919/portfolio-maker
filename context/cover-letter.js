"use client";
import React, { createContext, useContext, useState } from "react";
import { runAi } from "@/actions/ai";
import { readJson } from "@/lib/ai-text.mjs";

const CoverLetterContext = createContext();

export const useCoverLetter = () => useContext(CoverLetterContext);

export function CoverLetterProvider({ children }) {
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate cover letter content using AI
  const generateCoverLetterWithAI = async (data) => {
    try {
      setIsGenerating(true);
      
      const { 
        jobDescription, 
        fullName, 
        jobTitle, 
        company, 
        recipientName,
        recipientTitle,
        phone,
        email,
        address
      } = data;
      
      if (!jobDescription) {
        throw new Error('Job description is required for AI generation');
      }
      
      if (!fullName) {
        throw new Error('Your name is required for AI generation');
      }

      // Create a more detailed prompt using all available information
      const prompt = `
        Generate a professional cover letter for ${fullName} applying for ${jobTitle ? `a ${jobTitle} position` : 'a job'} 
        ${company ? `at ${company}` : ''}.
        
        Use the following candidate information for personalization:
        - Full Name: ${fullName}
        - Email: ${email || '[Email not provided]'}
        - Phone: ${phone || '[Phone not provided]'}
        - Address: ${address || '[Address not provided]'}
        
        ${recipientName ? `The letter is addressed to ${recipientName}${recipientTitle ? `, ${recipientTitle}` : ''}` : 'The letter will use an appropriate generic greeting'}
        
        The cover letter should include:
        1. Introduction paragraph that mentions the specific position and company
        2. A compelling body that highlights relevant qualifications and interest in the role
        3. A strong conclusion with a call to action
        
        IMPORTANT: Do NOT include "Dear [Name]," at the beginning or "Sincerely, [Name]" at the end.
        Do NOT include any salutation or closing signature. Only provide the main content paragraphs.
        
        The job description is as follows:
        ${jobDescription}
        
        You must return the response as a valid JSON object only, with the following format:
        {
          "title": "Cover Letter for [Job Title]",
          "introduction": "Introduction paragraph here...",
          "body": "Body paragraphs here...",
          "conclusion": "Conclusion paragraph here..."
        }
        
        Do not include any text, explanations, or formatting outside of the JSON object.
        Again, don't include salutations or closings in any of the sections.
      `;
      
      const aiResponse = await runAi(prompt);
      const parsedResponse = readJson(aiResponse);

      // Clean up the generated content to remove any salutations or signatures that might have been added
      const cleanContent = {
        title: parsedResponse.title || `Cover Letter for ${jobTitle || 'Job Application'}`,
        introduction: parsedResponse.introduction.replace(/^Dear\s+[^,]*,\s*/i, '').trim(),
        body: parsedResponse.body.trim(),
        conclusion: parsedResponse.conclusion.replace(/\s*Sincerely,\s*[\s\S]*$/i, '').trim(),
      };
      
      return cleanContent;
    } catch (error) {
      console.error('Error generating cover letter with AI:', error);
      throw error;
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <CoverLetterContext.Provider
      value={{
        generateCoverLetterWithAI,
        isGenerating
      }}
    >
      {children}
    </CoverLetterContext.Provider>
  );
}
