import { getCoverLetterById } from '@/actions/cover-letter';
import CoverLetterForm from '@/components/cover-letter/form';
import { notFound } from 'next/navigation';
import React from 'react';

export const metadata = {
  title: 'Edit Cover Letter',
  description: 'Edit your existing cover letter',
};

export default async function EditCoverLetterPage({ params }) {
  const coverLetter = await getCoverLetterById(params.id);
  
  if (!coverLetter) {
    notFound();
  }

  return (
    <div className="container max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Edit Cover Letter</h1>
      <CoverLetterForm existingCoverLetter={coverLetter} />
    </div>
  );
}