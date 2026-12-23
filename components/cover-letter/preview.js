"use client";

import React from 'react';
import { formatDate } from '@/lib/utils';

export default function CoverLetterPreview({ coverLetter }) {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Clean up the content to avoid duplications
  const cleanIntroduction = coverLetter.introduction
    .replace(/^Dear\s+[^,]*,\s*/i, '') // Remove salutation if present
    .trim();
    
  const cleanConclusion = coverLetter.conclusion
    .replace(/\s*Sincerely,\s*[\s\S]*$/i, '') // Remove signature if present
    .trim();

  return (
    <div className="p-8 font-serif max-w-4xl mx-auto">
      {/* Header with personal information */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold">{coverLetter.fullName}</h1>
        {coverLetter.email && <p>{coverLetter.email}</p>}
        {coverLetter.phone && <p>{coverLetter.phone}</p>}
        {coverLetter.address && <p>{coverLetter.address}</p>}
      </div>

      {/* Date */}
      <div className="mb-6">
        <p>{coverLetter.date || currentDate}</p>
      </div>

      {/* Recipient information */}
      {(coverLetter.recipientName || coverLetter.recipientTitle || coverLetter.company) && (
        <div className="mb-6">
          {coverLetter.recipientName && <p>{coverLetter.recipientName}</p>}
          {coverLetter.recipientTitle && <p>{coverLetter.recipientTitle}</p>}
          {coverLetter.company && <p>{coverLetter.company}</p>}
        </div>
      )}

      {/* Greeting */}
      <div className="mb-6">
        <p>
          {coverLetter.recipientName 
            ? `Dear ${coverLetter.recipientName},` 
            : coverLetter.recipientTitle 
              ? `Dear ${coverLetter.recipientTitle},`
              : 'Dear Hiring Manager,'}
        </p>
      </div>

      {/* Introduction */}
      <div className="mb-6">
        <div className="whitespace-pre-line">{cleanIntroduction}</div>
      </div>

      {/* Body */}
      <div className="mb-6">
        <div className="whitespace-pre-line">{coverLetter.body}</div>
      </div>

      {/* Conclusion */}
      <div className="mb-6">
        <div className="whitespace-pre-line">{cleanConclusion}</div>
      </div>

      {/* Signature */}
      <div className="mt-8">
        <p>{coverLetter.signature || 'Sincerely,'}</p>
        <p className="mt-4">{coverLetter.fullName}</p>
      </div>
    </div>
  );
}