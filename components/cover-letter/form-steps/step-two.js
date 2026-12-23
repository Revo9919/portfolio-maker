"use client";

import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/ui/form-field';
import { FileText, MessageSquare, ThumbsUp, Edit } from 'lucide-react';
import React from 'react';

export default function StepTwo({ coverLetterData, updateField }) {
  return (
    <div>
      {/* Introduction Section */}
      <div className="mb-8 pb-6 border-b dark:border-gray-700">
        <h3 className="text-lg font-medium mb-4 text-primary">Introduction</h3>
        <FormField
          label="Opening Paragraph"
          htmlFor="introduction"
          required
          description="Start with a greeting and briefly explain why you're writing"
        >
          <div className="relative">
            <Textarea 
              id="introduction"
              placeholder="Start with a greeting and briefly explain why you're writing..." 
              value={coverLetterData.introduction}
              onChange={(e) => updateField('introduction', e.target.value)}
              rows={4}
              required
              className="border-gray-300 dark:border-gray-600 resize-y pl-10"
            />
            <MessageSquare className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
          </div>
        </FormField>
      </div>
      
      {/* Body Section */}
      <div className="mb-8 pb-6 border-b dark:border-gray-700">
        <h3 className="text-lg font-medium mb-4 text-primary">Body Content</h3>
        <FormField
          label="Main Content"
          htmlFor="body"
          required
          description="Discuss your relevant experience, skills, and why you're the right fit for the position"
        >
          <div className="relative">
            <Textarea 
              id="body"
              placeholder="Discuss your relevant experience, skills, and why you're a good fit..." 
              value={coverLetterData.body}
              onChange={(e) => updateField('body', e.target.value)}
              rows={10}
              required
              className="border-gray-300 dark:border-gray-600 resize-y pl-10"
            />
            <FileText className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
          </div>
        </FormField>
      </div>
      
      {/* Conclusion Section */}
      <div className="mb-8 pb-6 border-b dark:border-gray-700">
        <h3 className="text-lg font-medium mb-4 text-primary">Conclusion</h3>
        <FormField
          label="Closing Paragraph"
          htmlFor="conclusion"
          required
          description="Express interest in an interview and thank the recipient"
        >
          <div className="relative">
            <Textarea 
              id="conclusion"
              placeholder="Express interest in an interview, thank the recipient for considering your application..." 
              value={coverLetterData.conclusion}
              onChange={(e) => updateField('conclusion', e.target.value)}
              rows={4}
              required
              className="border-gray-300 dark:border-gray-600 resize-y pl-10"
            />
            <ThumbsUp className="absolute left-3 top-4 h-4 w-4 text-gray-400" />
          </div>
        </FormField>
      </div>
      
      {/* Signature Section */}
      <div className="mb-4">
        <h3 className="text-lg font-medium mb-4 text-primary">Signature</h3>
        <FormField
          label="Closing Signature"
          htmlFor="signature"
          description="How you'll sign off your cover letter"
        >
          <div className="relative">
            <Input 
              id="signature"
              placeholder="Sincerely," 
              value={coverLetterData.signature || "Sincerely,"}
              onChange={(e) => updateField('signature', e.target.value)}
              className="border-gray-300 dark:border-gray-600 pl-10"
            />
            <Edit className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
        </FormField>
      </div>

      <div className="mt-6 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
        <p className="text-sm text-gray-600 dark:text-gray-400 flex items-start">
          <svg className="mr-2 h-5 w-5 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>
            <strong className="font-medium">Pro tip:</strong> Use specific examples from your experience that match the job requirements. Customize each section to highlight your most relevant qualifications.
          </span>
        </p>
      </div>
    </div>
  );
}