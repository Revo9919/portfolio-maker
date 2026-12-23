import { getCoverLetterById } from '@/actions/cover-letter';
import CoverLetterPreview from '@/components/cover-letter/preview';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

export async function generateMetadata({ params }) {
  const coverLetter = await getCoverLetterById(params.id);
  return {
    title: coverLetter ? `Cover Letter - ${coverLetter.title}` : 'Cover Letter Not Found',
  };
}

export default async function CoverLetterPage({ params }) {
  const coverLetter = await getCoverLetterById(params.id);

  if (!coverLetter) {
    notFound();
  }

  return (
    <div className="container max-w-4xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{coverLetter.title}</h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/cover-letter/edit/${params.id}`}>Edit</Link>
          </Button>
          <Button asChild>
            <Link href={`/cover-letter/download/${params.id}`}>Download PDF</Link>
          </Button>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
        <CoverLetterPreview coverLetter={coverLetter} />
      </div>
    </div>
  );
}