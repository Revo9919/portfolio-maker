import { getCoverLetterById } from '@/actions/cover-letter';
import { notFound } from 'next/navigation';
import React from 'react';
import { Button } from '@/components/ui/button';
import CoverLetterPreview from '@/components/cover-letter/preview';
import Link from 'next/link';
import PrintButton from '@/components/cover-letter/print-button';

export async function generateMetadata({ params }) {
  const coverLetter = await getCoverLetterById(params.id);
  return {
    title: coverLetter ? `Download - ${coverLetter.title}` : 'Cover Letter Not Found',
  };
}

export default async function DownloadCoverLetterPage({ params }) {
  const coverLetter = await getCoverLetterById(params.id);
  
  if (!coverLetter) {
    notFound();
  }

  return (
    <div className="container max-w-4xl mx-auto py-8">
      <div className="flex justify-between items-center mb-6 no-print">
        <h1 className="text-2xl font-bold">Download Cover Letter</h1>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/cover-letter/${params.id}`}>Back to View</Link>
          </Button>
          <PrintButton />
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden p-6 mb-8 print:shadow-none print:p-0">
        <p className="text-sm text-gray-500 mb-6 print:hidden no-print">
          To save as a PDF, click the Print button above and select &quot;Save as PDF&quot; as the destination.
        </p>
        
        <div className="print:p-0 print-content">
          <CoverLetterPreview coverLetter={coverLetter} />
        </div>
      </div>
    </div>
  );
}
