"use client";
import React from "react";
import { useRouter } from "next/navigation";
import CoverLetterForm from '@/components/cover-letter/form';
import { getCoverLetterById } from '@/actions/cover-letter';
import { FileEdit } from 'lucide-react';

export default function EditCoverLetterPage({ params }) {
  const [coverLetter, setCoverLetter] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  React.useEffect(() => {
    async function loadCoverLetter() {
      try {
        const data = await getCoverLetterById(params.id);
        if (!data) {
          router.push('/dashboard/cover-letter');
          return;
        }
        setCoverLetter(data);
      } catch (error) {
        console.error('Error loading cover letter:', error);
      } finally {
        setLoading(false);
      }
    }
    
    loadCoverLetter();
  }, [params.id, router]);

  if (loading) {
    return (
      <div className="w-full max-w-none px-2 py-6">
        <div className="animate-pulse px-2">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 w-1/3 mb-8 rounded"></div>
          <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-none px-2 py-6">
      <div className="mb-6 px-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-full">
            <FileEdit className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-50">Edit Cover Letter</h1>
        </div>
        {coverLetter && (
          <p className="text-muted-foreground text-lg ml-12">
            Update your cover letter for "{coverLetter.title}"
          </p>
        )}
      </div>
      {coverLetter && <CoverLetterForm existingCoverLetter={coverLetter} />}
    </div>
  );
}