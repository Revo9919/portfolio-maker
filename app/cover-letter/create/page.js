import CoverLetterForm from '@/components/cover-letter/form';
import React from 'react';
import { FileText } from 'lucide-react';

export const metadata = {
  title: 'Create Cover Letter',
  description: 'Create a new cover letter',
};

export default function CreateCoverLetterPage() {
  return (
    <div className="w-full max-w-none px-2 py-6">
      <div className="mb-6 px-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-full">
            <FileText className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Create New Cover Letter</h1>
        </div>
        <p className="text-muted-foreground text-lg ml-12">
          Design a professional cover letter to showcase your qualifications
        </p>
      </div>
      <CoverLetterForm />
    </div>
  );
}