import { getCoverLetters } from '@/actions/cover-letter';
import CoverLetterCard from '@/components/cards/cover-letter-card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

export const metadata = {
  title: 'Cover Letters',
  description: 'Manage your cover letters',
};

export default async function CoverLettersPage() {
  const coverLetters = await getCoverLetters();

  return (
    <div className="container max-w-6xl mx-auto py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Your Cover Letters</h1>
        <Button asChild>
          <Link href="/cover-letter/create">Create New Cover Letter</Link>
        </Button>
      </div>
      
      {coverLetters.length === 0 ? (
        <div className="text-center py-10">
          <h2 className="text-xl mb-4">You don't have any cover letters yet</h2>
          <p className="mb-6">Create your first cover letter to get started</p>
          <Button asChild>
            <Link href="/cover-letter/create">Create Cover Letter</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coverLetters.map((coverLetter) => (
            <CoverLetterCard key={coverLetter._id} coverLetter={coverLetter} />
          ))}
        </div>
      )}
    </div>
  );
}